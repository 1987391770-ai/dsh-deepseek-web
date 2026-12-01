/**
 * Launcher rows for dsh-deepseek-web.
 *
 * The entry opens the DeepSeek web chat in the right Sidebar's **Browser** tab:
 * that tab loads pages as real top-level documents in its own Electron webview,
 * so the site's anti-framing policy never applies and no proxy is involved.
 *
 * IMPORTANT — how the wiring reaches the page. The Desktop boot renderer applies
 * an injection `script` row by creating an element and assigning `textContent`,
 * which browsers never execute. A script row would therefore ship a button with
 * no behaviour. The behaviour instead travels inside the markup as an inline
 * event attribute on a 1px image whose custom-scheme source can never resolve:
 * the attribute is compiled when `insertAdjacentHTML` parses the row, and its
 * `error` fires immediately, so the wiring installs itself on arrival.
 */

/** Marker attribute so a doubled injection never produces two launchers. */
const MARKER = 'data-dsh-deepseek-web-launcher'

/** The official site. A Browser tab loads it top-level, so no proxy is involved. */
const TARGET_URL = 'https://chat.deepseek.com/'

/** Official mark path data, inlined so the button needs no network or extra asset. */
const MARK_PATH = 'M48.8354 10.0479C48.3232 9.79199 48.1025 10.2798 47.8032 10.5278C47.7007 10.6079 47.6143 10.7119 47.5273 10.8076C46.7793 11.624 45.9048 12.1597 44.7622 12.0957C43.0923 12 41.666 12.5356 40.4058 13.8398C40.1377 12.2319 39.2476 11.272 37.8926 10.6558C37.1836 10.3359 36.4668 10.0156 35.9702 9.31982C35.6235 8.82373 35.5293 8.27197 35.356 7.72754C35.2456 7.3999 35.1353 7.06396 34.7651 7.00781C34.3633 6.94385 34.2056 7.2876 34.0479 7.57568C33.418 8.75195 33.1733 10.0479 33.1973 11.3599C33.2524 14.312 34.4736 16.6641 36.8999 18.3359C37.1758 18.5278 37.2466 18.7197 37.1597 19C36.9946 19.5757 36.7974 20.1357 36.624 20.7119C36.5137 21.0801 36.3486 21.1597 35.9624 21C34.6309 20.4321 33.481 19.5918 32.4644 18.5757C30.7393 16.8721 29.1792 14.9917 27.2334 13.52C26.7764 13.1758 26.3193 12.856 25.8467 12.5518C23.8618 10.584 26.1069 8.96777 26.627 8.77588C27.1704 8.57568 26.8159 7.8877 25.0591 7.896C23.3022 7.90381 21.6953 8.50391 19.647 9.30371C19.3477 9.42383 19.0322 9.51172 18.7095 9.58398C16.8501 9.22363 14.9199 9.14355 12.9033 9.37598C9.10596 9.80762 6.07275 11.6396 3.84326 14.7681C1.16455 18.5278 0.53418 22.7998 1.30664 27.2559C2.11768 31.9521 4.46582 35.8398 8.07373 38.8799C11.8159 42.0322 16.1255 43.5762 21.041 43.2803C24.0269 43.104 27.3516 42.6963 31.1016 39.4561C32.0469 39.936 33.0396 40.1279 34.686 40.272C35.9546 40.3921 37.1758 40.208 38.1211 40.0078C39.6021 39.688 39.4995 38.2881 38.9639 38.0322C34.623 35.9678 35.5762 36.8081 34.71 36.1279C36.9155 33.4639 40.2402 30.6958 41.54 21.728C41.6426 21.0161 41.5557 20.5679 41.54 19.9917C41.5322 19.6396 41.6108 19.5039 42.0049 19.4639C43.0923 19.3359 44.1479 19.0317 45.1167 18.4878C47.9292 16.9199 49.064 14.3438 49.3315 11.2559C49.3711 10.7837 49.3237 10.2959 48.8354 10.0479ZM24.3262 37.8398C20.1196 34.4639 18.0791 33.3521 17.2358 33.3999C16.4482 33.4482 16.5898 34.3682 16.7632 34.9678C16.9443 35.5601 17.1812 35.9683 17.5117 36.4878C17.7402 36.832 17.8979 37.3442 17.2832 37.728C15.9282 38.584 13.5728 37.4399 13.4624 37.3838C10.7207 35.7358 8.42822 33.5601 6.81348 30.584C5.25342 27.7197 4.34766 24.6479 4.19775 21.3677C4.1582 20.5757 4.38672 20.2959 5.15869 20.1519C6.17529 19.96 7.22314 19.9199 8.23926 20.0718C12.5327 20.7119 16.1885 22.6719 19.2529 25.7759C21.002 27.5439 22.3252 29.6558 23.6885 31.7202C25.1377 33.9121 26.6978 36 28.6831 37.7119C29.3843 38.312 29.9434 38.7681 30.479 39.104C28.8643 39.2881 26.1699 39.3281 24.3262 37.8398ZM26.3433 24.6001C26.3433 24.248 26.6191 23.9678 26.9658 23.9678C27.0444 23.9678 27.1152 23.9839 27.1782 24.0078C27.2651 24.04 27.3438 24.0879 27.4067 24.1602C27.5171 24.272 27.5801 24.4321 27.5801 24.6001C27.5801 24.9521 27.3042 25.2319 26.9575 25.2319C26.6108 25.2319 26.3433 24.9521 26.3433 24.6001ZM32.6064 27.8799C32.2046 28.0479 31.8027 28.1919 31.4165 28.208C30.8179 28.2397 30.1641 27.9922 29.8096 27.688C29.2583 27.2158 28.8643 26.9521 28.6987 26.1279C28.6279 25.7759 28.6675 25.2319 28.7305 24.9199C28.8721 24.248 28.7144 23.8159 28.2495 23.4238C27.8716 23.104 27.3911 23.0161 26.8633 23.0161C26.666 23.0161 26.4849 22.9277 26.3511 22.856C26.1304 22.7441 25.9492 22.4639 26.1226 22.1201C26.1777 22.0078 26.4458 21.7358 26.5088 21.688C27.2256 21.272 28.0527 21.4077 28.8169 21.7197C29.5259 22.0161 30.0615 22.5601 30.834 23.3281C31.6216 24.2559 31.7632 24.5117 32.2124 25.208C32.5669 25.752 32.8901 26.312 33.1104 26.9521C33.2446 27.3521 33.0713 27.6802 32.6064 27.8799Z'

/** Styles for the launcher and its status toast. */
const STYLES = `
.dsw-launcher{position:fixed;right:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:8px;
height:38px;padding:0 14px 0 11px;border:1px solid var(--dsw-alias-border-l1,#e5e6eb);border-radius:999px;
background:var(--dsw-alias-bg-l2,#fff);color:var(--dsw-alias-label-primary,#1d2129);font:500 13px/1 -apple-system,
BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.12);
transition:background .15s ease,box-shadow .15s ease}
.dsw-launcher:hover{background:var(--dsw-alias-bg-l3,#f2f3f5);box-shadow:0 6px 20px rgba(0,0,0,.16)}
.dsw-launcher:active{transform:translateY(1px)}
.dsw-launcher:focus-visible{outline:2px solid #4D6BFE;outline-offset:2px}
.dsw-launcher[disabled]{opacity:.7;cursor:default}
.dsw-launcher .dsw-mark{display:grid;place-items:center;width:20px;height:20px;flex:none}
.dsw-launcher .dsw-mark svg{display:block}
.dsw-launcher[data-state="busy"] .dsw-mark{animation:dsw-pulse 1s ease-in-out infinite}
@keyframes dsw-pulse{0%,100%{opacity:1}50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){.dsw-launcher[data-state="busy"] .dsw-mark{animation:none}}
.dsw-toast{position:fixed;right:16px;bottom:64px;z-index:2147483000;max-width:360px;padding:10px 14px;
border-radius:10px;background:var(--dsw-alias-bg-l1,#fff);color:var(--dsw-alias-label-primary,#1d2129);
border:1px solid var(--dsw-alias-border-l1,#e5e6eb);box-shadow:0 8px 28px rgba(0,0,0,.16);
font:400 12px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
.dsw-toast[hidden]{display:none}
.dsw-toast code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;word-break:break-all}
`

/**
 * Turn handler source into a value that is safe inside a double-quoted HTML
 * attribute.
 *
 * The body must be one line, because an attribute cannot carry raw newlines, and
 * with no newlines left every `//` inside a string (each `https://`) would open
 * a comment that swallows the rest of the handler. Comments are therefore
 * removed before the lines are joined.
 * @param script - handler source, one statement per line.
 * @returns attribute-safe, single-line encoder output.
 */
function attributeEncoded(script) {
  const lines = script
    .split('\n')
    .map(line => line.replace(/\s+\/\/.*$/, ''))
    .filter(line => !/^\s*\/\//.test(line))
  return lines
    .join(' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
}

/**
 * The launcher markup: the button, its toast and the boot image that carries
 * the wiring.
 * @param options - display title and the handler source.
 * @returns the HTML fragment to append to the document body.
 */
function launcherMarkup(options) {
  const label = options.title.replace(/[<>&"]/g, character => `&#${character.charCodeAt(0)};`)
  return `<button type="button" class="dsw-launcher" ${MARKER} aria-label="${label}" title="${label}">`
    + '<span class="dsw-mark" aria-hidden="true">'
    + '<svg width="20" height="16" viewBox="0 6 50 38" fill="none" role="img">'
    + `<path d="${MARK_PATH}" fill="#4D6BFE"/>`
    + '</svg></span>'
    + `<span>${label}</span>`
    + `<div class="dsw-toast" ${MARKER}-toast hidden role="status" aria-live="polite"></div>`
    + '</button>'
    + '<img alt="" width="1" height="1" style="position:absolute;opacity:0;pointer-events:none" '
    + `src="dsh-deepseek-web://boot" onerror="${attributeEncoded(options.script)}">`
}

/**
 * Build the handler that opens the Browser tab and fills its address.
 *
 * The address box is a React-controlled input: a plain `value` write is
 * discarded on the next render, so the native setter plus a bubbling `input`
 * event is what React actually observes. Every lookup is retried because the
 * tab mounts asynchronously.
 * @param targetUrl - page the Browser tab should load.
 * @returns handler source, one statement per line.
 */
function launcherScript(targetUrl) {
  return `(() => {
  const ADDRESS = ${JSON.stringify(targetUrl || TARGET_URL)};
  const MARK = '${MARKER}';
  const button = () => document.querySelector('[' + MARK + ']');
  const toast = () => document.querySelector('[' + MARK + '-toast]');
  let hideTimer = 0;
  const say = (text, html, sticky) => {
    const box = toast();
    if (box === null) return;
    if (hideTimer !== 0) { clearTimeout(hideTimer); hideTimer = 0 }
    if (text === null) { box.hidden = true; box.textContent = ''; return }
    box.hidden = false;
    if (html) box.innerHTML = text; else box.textContent = text;
    if (!sticky) hideTimer = setTimeout(() => { box.hidden = true }, 6000);
  };
  const sleep = ms => new Promise(done => setTimeout(done, ms));
  const waitFor = async (find, timeout) => {
    const deadline = Date.now() + timeout;
    for (;;) {
      const found = find();
      if (found !== null && found !== undefined) return found;
      if (Date.now() > deadline) return null;
      await sleep(100);
    }
  };
  const setValue = (input, value) => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    setter.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };
  // The right Sidebar renders its column only while shown. The expand control is
  // present exactly when the column is collapsed, so its absence means "already
  // open" regardless of which attribute the shell happens to expose today.
  const collapseControl = () => {
    const expand = document.querySelector('[data-sidebar-right-expand]');
    if (expand instanceof HTMLElement) return expand;
    const toggle = document.querySelector('[data-sidebar-right-toggle]');
    return toggle instanceof HTMLElement ? toggle : null;
  };
  const ensureSidebar = async () => {
    const control = collapseControl();
    if (control === null) return;
    control.click();
  };
  const browserEntry = () => {
    const capsule = document.querySelector('[data-sidebar-right-guide-entry="browser"]');
    if (capsule !== null) return capsule;
    // A fresh conversation shows the start page instead, whose tool cards have
    // no data attribute of their own. Those cards print the shipped shortcut, so
    // the card carrying the platform's new-Browser keys identifies the target.
    const startPage = document.querySelector('[data-sidebar-right-panel], [data-sidebar-right-open]');
    if (startPage === null) return null;
    const buttons = Array.from(startPage.querySelectorAll('button, [role="button"], a'));
    for (const candidate of buttons) {
      const text = (candidate.textContent || '').split(/[\\s\\u00a0]+/).join(' ');
      if (text.indexOf('Ctrl + T') !== -1 && /浏览|Browser/.test(text)) return candidate;
    }
    return null;
  };
  const addressBox = () => {
    // The Browser toolbar's field is the only editable text input inside the
    // right column; the conversation composer is a textarea in the main column,
    // so scoping to the column is what keeps them apart. Every frame-level
    // attribute is tried because the column's own markup differs between the
    // guide page, a content tab and the start page.
    const roots = [
      ...Array.from(document.querySelectorAll('[data-sidebar-right-tab]')).filter(node => node.tagName !== 'SPAN'),
      ...Array.from(document.querySelectorAll('[data-sidebar-right-open]')),
      ...Array.from(document.querySelectorAll('[data-sidebar-right-panel]')),
      ...Array.from(document.querySelectorAll('[data-sidebar-right-session]')),
    ];
    const pick = root => Array.from(root.querySelectorAll('input')).find(candidate => !candidate.readOnly && candidate.type !== 'checkbox' && candidate.type !== 'radio' && candidate.type !== 'file' && !candidate.disabled);
    // Prefer a field that already holds an address, then any plain text field.
    for (const root of roots) {
      const input = pick(root);
      if (input !== undefined && input.value.indexOf('://') > 0) return input;
    }
    for (const root of roots) {
      const input = pick(root);
      if (input !== undefined) return input;
    }
    return null;
  };
  const submitAddress = box => {
    const form = box.closest('form');
    if (form !== null) {
      if (form.requestSubmit) form.requestSubmit();
      else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      return;
    }
    const go = box.parentElement && box.parentElement.querySelector('button[type="submit"]');
    if (go !== null) { go.click(); return }
    box.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true }));
  };
  // The right column's own frame. It exists whether the column shows a session,
// the start page, or nothing at all — so it, not a Session node, tells whether
// the column is rendered. A fresh conversation shows the start page with tool
// cards and no Session subtree at all.
  const rightColumn = () => document.querySelector('[data-sidebar-right-session], [data-sidebar-right-open], [data-sidebar-right-panel]');
  const isRendered = element => element !== null && window.getComputedStyle(element).display !== 'none';

  const openInBrowser = async () => {
    // Already showing the page: just bring it back rather than opening another.
    const loaded = document.querySelector('iframe[src="' + ADDRESS + '"], webview[src="' + ADDRESS + '"]');
    if (loaded !== null) return 'reused';

    await ensureSidebar();
    // The column animates open; wait for any of its frames to be laid out.
    const ready = await waitFor(() => isRendered(rightColumn()) ? true : null, 3000);
    if (ready === null) return 'no-sidebar';

    const existing = await waitFor(addressBox, 400);
    if (existing !== null) {
      // A Browser tab is already in front: reuse it.
      setValue(existing, ADDRESS);
      await sleep(80);
      submitAddress(existing);
      return 'reused';
    }

    // Preferred: the guide page's own Browser capsule, which opens in place.
    const entry = await waitFor(browserEntry, 1500);
    if (entry instanceof HTMLElement) {
      entry.click();
    } else {
      // Otherwise use the shipped Ctrl+T command. It is the one route that works
      // from every state — start page, another content tab, or an empty pane —
      // because it targets whichever pane currently has focus.
      const scope = document.querySelector('[data-sidebar-right-open]')
        || document.querySelector('[data-sidebar-right-session]')
        || document.querySelector('[data-sidebar-right-panel]')
        || document.body;
      const fire = target => target.dispatchEvent(new KeyboardEvent('keydown', {
        key: 't', code: 'KeyT', keyCode: 84, which: 84, ctrlKey: true, bubbles: true, cancelable: true,
      }));
      fire(scope);
      // The shortcut listens on a focused surface; focusing the column first
      // covers shells that bind it to the document instead.
      await sleep(400);
      if (await waitFor(addressBox, 600) === null) {
        const expand = document.querySelector('[data-sidebar-right-expand]');
        if (expand instanceof HTMLElement) expand.focus();
        const pane = document.querySelector('[data-sidebar-right-panel]') || scope;
        if (pane instanceof HTMLElement) pane.scrollIntoView({ block: 'nearest' });
        fire(document);
      }
    }

    const box = await waitFor(addressBox, 6000);
    if (box === null) return 'no-address-box';
    setValue(box, ADDRESS);
    await sleep(80);
    submitAddress(box);
    return 'opened';
  };
  const manual = '请在右侧栏点 + 选择 Browser，然后打开：<code>' + ADDRESS + '</code>';
  const REASONS = {
    'no-sidebar': '右侧栏没打开。',
    'no-browser-entry': '没找到右侧栏的 Browser 入口。',
    'no-address-box': '已打开标签但没找到地址栏。',
  };
  const trigger = button();
  if (trigger === null) return;
  trigger.addEventListener('click', async () => {
    if (trigger.disabled) return;
    trigger.setAttribute('disabled', '');
    trigger.dataset.state = 'busy';
    say('正在打开 DeepSeek…');
    try {
      const result = await openInBrowser();
      say(REASONS[result] !== undefined ? REASONS[result] + manual : null, true);
    } catch (error) {
      say('自动打开失败。' + manual, true);
    } finally {
      trigger.removeAttribute('disabled');
      delete trigger.dataset.state;
    }
  });
})()`
}

/**
 * Structured index rows for the launcher.
 * @param options - display title and target address.
 * @returns `{ style, html }` row payloads.
 */
export function launcherRows(options) {
  return {
    style: STYLES,
    html: launcherMarkup({ title: options.title, script: launcherScript(options.targetUrl) }),
  }
}

/**
 * Append the launcher, its styles and its wiring to one rendered index page.
 * @param html - rendered index document.
 * @param options - display title and target address.
 * @returns the transformed document.
 */
export function injectLauncher(html, options) {
  if (html.includes(MARKER)) return html
  const head = `<style ${MARKER}-style>${STYLES}</style>`
  const body = launcherMarkup({ title: options.title, script: launcherScript(options.targetUrl) })
  const withHead = html.includes('</head>')
    ? html.replace('</head>', `${head}</head>`)
    : `${head}${html}`
  if (!withHead.includes('</body>')) return withHead + body
  return withHead.replace(/<\/body>(?![\s\S]*<\/body>)/, `${body}</body>`)
}