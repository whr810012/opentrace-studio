import { hardenHistoryUrlForUstat } from './ustatHistoryGuard'

/** UStat 公开统计脚本（可被 VITE_USTAT_SCRIPT_URL 覆盖） */
const DEFAULT_USTAT_SRC =
  'https://01a23079-4c1b-7851-837d-11a1e8d050f6.spst2.com/ustat.js'

/** 仅生产环境注入站点统计；开发环境默认不加载。 */
export function installSiteAnalytics(): void {
  if (typeof document === 'undefined') return

  const envSrc = (import.meta.env.VITE_USTAT_SCRIPT_URL as string | undefined)?.trim()
  const scriptSrc = envSrc || (import.meta.env.PROD ? DEFAULT_USTAT_SRC : undefined)
  if (!scriptSrc) return

  const existing = document.querySelector<HTMLScriptElement>(`script[src="${scriptSrc}"]`)
  if (existing) {
    hardenHistoryUrlForUstat()
    return
  }

  const scriptEl = document.createElement('script')
  scriptEl.async = true
  scriptEl.src = scriptSrc
  scriptEl.addEventListener('load', () => hardenHistoryUrlForUstat(), { once: true })
  document.head.appendChild(scriptEl)
}
