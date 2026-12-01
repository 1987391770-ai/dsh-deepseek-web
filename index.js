/**
 * dsh-deepseek-web — a one-click entry to the DeepSeek web chat.
 *
 * The right Sidebar's **Browser** tab loads pages as real top-level documents
 * in an Electron webview, so the site's `frame-ancestors 'none'` never applies
 * and no reverse proxy is needed. This plugin therefore does one thing: it adds
 * a launcher to the running page that opens the chat in a Browser tab and types
 * the address in, so the user does not have to.
 *
 * It runs from the Host's structured index-injection rows
 * (`webserver/index-inject`), which is what the Desktop shell renders its page
 * from — a `tapIndex` string transform would never reach that window.
 */

import { launcherRows } from './launcher.js'

/** Public plugin name for diagnostics. */
export const name = 'deepseek-web'

/** Required Host services: only the web server publishes the index table. */
export const inject = ['webServer']

/** Default launcher label. */
const DEFAULT_LAUNCHER_TITLE = 'DeepSeek 对话'

/** Default site the entry opens. */
const DEFAULT_TARGET_URL = 'https://chat.deepseek.com/'

/**
 * Plugin configuration, exposed through the Standard Schema contract the Loader
 * validates against. Both fields are normalized here so `apply` always receives
 * concrete values.
 */
export const Config = {
  '~standard': {
    version: 1,
    vendor: 'dsh-deepseek-web',
    validate(input) {
      const source = input !== null && typeof input === 'object' ? input : {}
      const rawUrl = typeof source.targetUrl === 'string' && source.targetUrl.trim() !== ''
        ? source.targetUrl.trim()
        : DEFAULT_TARGET_URL
      let parsed
      try {
        parsed = new URL(rawUrl)
      } catch {
        return { issues: [{ message: `deepseek-web: targetUrl is not a valid URL: ${JSON.stringify(rawUrl)}`, path: ['targetUrl'] }] }
      }
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return { issues: [{ message: `deepseek-web: targetUrl must be http(s), got ${JSON.stringify(rawUrl)}`, path: ['targetUrl'] }] }
      }
      return {
        value: {
          launcherTitle: typeof source.launcherTitle === 'string' && source.launcherTitle.trim() !== ''
            ? source.launcherTitle.trim()
            : DEFAULT_LAUNCHER_TITLE,
          targetUrl: parsed.href,
          enabled: source.enabled !== false,
        },
      }
    },
  },
}

/**
 * Contribute the launcher rows to every rendered index page.
 * @param ctx - plugin context carrying the web server.
 * @param config - validated plugin configuration.
 */
export function apply(ctx, config) {
  if (config.enabled === false) return
  ctx.on('webserver/index-inject', (table) => {
    const rows = launcherRows({
      title: config.launcherTitle || DEFAULT_LAUNCHER_TITLE,
      targetUrl: config.targetUrl || DEFAULT_TARGET_URL,
    })
    // Only two rows: the markup carries its own wiring through an attribute
    // handler, because the boot renderer appends `<script>` rows by textContent
    // and never executes them.
    table.push(
      { kind: 'style', text: rows.style },
      { kind: 'html', placement: 'body', html: rows.html },
    )
  })
}