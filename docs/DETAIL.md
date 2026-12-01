# 实现细节

## 为什么是 Browser 标签，不是 iframe 或代理

网页版 DeepSeek 有两道限制：

1. `Content-Security-Policy: frame-ancestors 'none'` —— 禁止被 iframe 嵌入；
2. 登录请求体经过加密，风控密钥只下发给**顶层页面**。

实测证据（早期代理版本抓到的响应）：

```
POST /api/v0/users/create_sms_verification_code
{"code":40006,"msg":"REQUEST_DECRYPT_FAILED","data":null}
```

页面同时弹出「使用环境异常 — 当前页面的使用环境可能存在数据和隐私泄露风险」。

右侧栏的 Browser 标签是 Electron webview，加载的是**顶层页面**，两道限制都不适用。因此本插件不需要任何反向代理。

## 注入机制

通过 `webserver/index-inject` 事件向启动页注入行。Desktop 外壳渲染页面时读的是这张表，而不是 `index.html` 文本——所以 `tapIndex` 那种字符串变换**到不了** Desktop 窗口。

### 关键坑：script 行不会执行

DSH 启动渲染器处理 `script` 行时：

```js
const el = document.createElement('script')
el.textContent = row.text
document.body.append(el)
```

按 HTML 规范，**这样创建的 script 不会执行**。如果行为逻辑写在 script 行里，按钮会显示但点击无反应（这个 bug 实际发生过）。

因此行为逻辑随 HTML 行进页面：一张 `src` 指向自定义协议（`dsh-deepseek-web://boot`）的 1px 图片，永远解析失败，其 `onerror` 在 `insertAdjacentHTML` 解析标记时被编译并立即执行。

### 属性编码的三个约束

内联事件处理器要放进 HTML 属性，必须处理：

1. **不能有换行** —— 属性值会被压成一行；
2. **不能有裸 `"`** —— 会被属性转义成 `&quot;`；
3. **不能残留 `//`** —— 压成一行后，`https://` 里的 `//` 会被当成行注释，吞掉后面的全部代码。

所以顺序必须是：**先剔除注释行 → 再合并为一行 → 最后转义**。

## 自动化定位

| 目标 | 选择器 | 说明 |
| --- | --- | --- |
| 侧栏是否收起 | `[data-sidebar-right-expand]` | 存在即收起，点它展开 |
| 侧栏已渲染 | `[data-sidebar-right-session|open|panel]` | 任一存在即可 |
| Browser 卡片 | `[data-sidebar-right-guide-entry="browser"]` | `kind` 由 tab registry 固定 |
| 地址栏 | 侧栏内第一个可编辑 text input | 聊天框是 main column 的 textarea，按位置天然区分 |

CSS 类名是 hash 的、`aria-label` 是本地化的，都不可作选择器。

**新会话的坑**：新会话右侧栏显示的是「开始」页（工具卡片列表），**没有任何 Session 节点**。早期版本用 `[data-sidebar-right-session]` 判断侧栏是否打开，在新会话里会误判为「侧栏没打开」而直接放弃。现在改为检查侧栏的**外框**（`open`/`panel`/`session` 任一），并在开始页按卡片上的快捷键提示（`Ctrl + T` + 「浏览器」）定位 Browser 工具卡。

### 地址栏是 React 受控输入

直接改 `input.value` 会被下一次渲染覆盖。正确做法：

```js
const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
setter.call(input, value)
input.dispatchEvent(new Event('input', { bubbles: true }))
```

## 降级路径

```
已加载该地址 → 复用
  ↓
展开侧栏 → 等渲染
  ↓
有 Browser 标签 → 直接填地址
  ↓
有 Browser 卡片 → 点开
  ↓
切到向导页 → 再找卡片
  ↓
Ctrl+T 快捷键
  ↓
提示具体卡点
```

## 会话为什么不能持久化

Browser 标签的 partition 由主进程生成：

```js
partition = `dsh-sidebar-browser-${randomUUID()}`
```

无 `persist:` 前缀，不落盘，进程退出即销毁。插件既不能指定 partition，也没有创建窗口的 IPC 通道，所以无法改变。这是 DSH 的刻意隔离。

## 走过的弯路

最初判定「必须代理」，于是做了完整的反向代理：同源化、`fe-static` 静态域代理、POST 支持、Cookie jar、独立端口、CSP 改写、SRI 剔除、History 路由折叠。

后来确认 Browser 标签加载顶层页面、代理从开始就是多余的，全部移除。

教训：**先确认载体是否受限制，再决定要不要造中间层。**