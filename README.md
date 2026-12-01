# dsh-deepseek-web

**把网页版 DeepSeek 一键接进 DeepSeek Harness。** 点右下角按钮，自动在右侧栏的 Browser 标签打开 [chat.deepseek.com](https://chat.deepseek.com/)，不用复制粘贴、不用切换应用。

> [English](#english) below.

![按钮样式](docs/preview.png)

## 为什么这样做

网页版 DeepSeek **禁止被 iframe 嵌入**（`Content-Security-Policy: frame-ancestors 'none'`），而且它的登录请求需要风控密钥，密钥只发给顶层页面。所以：

- ❌ 用 iframe 弹窗嵌入 → 页面白屏，或登录时报 `REQUEST_DECRYPT_FAILED` + 「使用环境异常」
- ✅ 用右侧栏 **Browser 标签** → 它是 Electron webview，加载的是**顶层页面**，以上问题都不存在

**不需要任何反向代理。** 直连官方地址即可。

## 安装

### 方式一：本地目录安装

```bash
git clone https://github.com/1987391770-ai/dsh-deepseek-web.git
```

然后在 DeepSeek Harness 里：**插件 → 添加插件 → 选择本地目录**，指向仓库根目录。

### 方式二：从 npm 安装（发布后）

```bash
dsh plugin install dsh-deepseek-web
```

安装后重启一次 DeepSeek Harness，页面右下角会出现按钮。

## 使用

点右下角的 **DeepSeek 对话** 按钮，它会自动：

1. 展开右侧栏（如果收起的话）
2. 找到并进入 Browser 标签
3. 填入地址并加载
4. 首次使用时登录一次 DeepSeek 账号

之后就可以在右侧栏里正常对话了。

## 配置

在 profile 的 `cordis.patch.yml` 里：

```yaml
- insert:
    - id: deepseek-web
      name: dsh-deepseek-web
      config:
        launcherTitle: DeepSeek 对话            # 按钮文字
        targetUrl: https://chat.deepseek.com/   # 目标地址
        enabled: true                            # false 则完全不注入
```

## 已知限制

**关闭 DeepSeek Harness 后需要重新登录一次。**

这不是 DeepSeek 的限制，而是 DSH 的设计——Browser 标签的会话是内存级的：

```js
partition = `dsh-sidebar-browser-${randomUUID()}`
```

没有 `persist:` 前缀，不落盘，进程退出即销毁。插件无法改变（没有创建窗口的 IPC 通道，也不能指定 partition）。

- 不关闭 DSH → 登录态一直保持
- 必须重启后免登录 → 只能用系统浏览器直接打开 `https://chat.deepseek.com/`

其他：

- 依赖右侧栏 Browser 标签（Desktop 默认启用）
- 元素定位基于 DSH 的 `data-sidebar-right-*` 属性，DSH 大版本升级后可能需要适配
- 按钮位置固定在右下角

## 实现说明

注入走 `webserver/index-inject`（Desktop 渲染页面靠这张表）。

一个关键坑：DSH 的启动渲染器应用 `script` 注入行时用的是

```js
el.textContent = row.text
document.body.append(el)
```

**这样创建的 script 浏览器不会执行**。所以行为逻辑必须随 HTML 行进页面——本插件用一张指向自定义协议、永远解析失败的 1px 图片，靠它的 `onerror` 立即执行绑定代码。

地址栏是 React 受控输入，必须用 `HTMLInputElement.prototype.value` 的原生 setter 再派发 `input` 事件，React 才会接收。

## 许可证

MIT

---

<a id="english"></a>

## English

**One-click DeepSeek web chat inside DeepSeek Harness.** A floating button in the bottom-right corner opens [chat.deepseek.com](https://chat.deepseek.com/) in the right Sidebar's Browser tab.

### Why a Browser tab and not an iframe

The DeepSeek web app sends `Content-Security-Policy: frame-ancestors 'none'` and its sign-in requests are encrypted with a key issued only to **top-level** pages. Embedding it in an iframe yields a blank page, or `REQUEST_DECRYPT_FAILED` with DeepSeek's own "使用环境异常" notice.

The Sidebar's Browser tab is an Electron webview that loads the site as a top-level document, so neither restriction applies. **No reverse proxy is involved.**

### Install

```bash
git clone https://github.com/1987391770-ai/dsh-deepseek-web.git
```

In DeepSeek Harness: **Plugins → Add plugin → select the local directory**. Restart once.

### Configure

```yaml
- insert:
    - id: deepseek-web
      name: dsh-deepseek-web
      config:
        launcherTitle: DeepSeek
        targetUrl: https://chat.deepseek.com/
        enabled: true
```

### Limitations

Signing in again is required after DeepSeek Harness restarts: the Browser tab uses an in-memory Electron partition (`dsh-sidebar-browser-${randomUUID()}`, no `persist:` prefix), which a plugin cannot change.

### License

MIT