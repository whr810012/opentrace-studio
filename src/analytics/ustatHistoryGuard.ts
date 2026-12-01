/**
 * UStat 会包装 history.pushState/replaceState，并用第 3 参拼 URL。
 * 当第 3 参为 undefined/null 时，会被写成字面量路径 "/undefined"。
 * 在 UStat 脚本加载后包一层，把无效 URL 回退到当前地址。
 */
export function hardenHistoryUrlForUstat(): void {
  if (typeof window === 'undefined') return
  const flag = window as Window & { __ustatHistoryHardened?: boolean }
  if (flag.__ustatHistoryHardened) return
  flag.__ustatHistoryHardened = true

  const currentUrl = () => `${location.pathname}${location.search}${location.hash}`
  const sanitize = (url: string | URL | null | undefined) => {
    if (url == null) return currentUrl()
    const asString = String(url)
    if (!asString || asString === 'undefined' || asString === 'null') return currentUrl()
    return url
  }

  for (const method of ['pushState', 'replaceState'] as const) {
    const original = history[method].bind(history)
    history[method] = ((data: unknown, unused: string, url?: string | URL | null) =>
      original(data, unused, sanitize(url))) as History['pushState']
  }
}
