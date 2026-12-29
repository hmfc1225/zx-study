/**
 * 修正 PrimeVue Select 浮层的定位偏移。
 *
 * 现象：浏览器里打开下拉框，选项面板有时会整体跳到触发元素的左侧。
 * 原因：PrimeVue 的 absolutePosition 在「触发元素 + 浮层宽度超出视口」时，
 * 会改用 `left = 触发元素 left + 触发元素宽度 - 浮层宽度` 的分支
 * （即让浮层右边缘与触发元素右边缘对齐），overlay 比触发框宽时视觉上就是左移。
 * Electron 下不触发，是因为 Windows 字体与浏览器回退字体宽度不同，
 * 浮层往往刚好不超出视口。
 *
 * 处理：浮层出现后，若其宽度超过触发元素，把它收窄到触发元素宽度，
 * 这样 f.left + overlayWidth <= viewport 始终成立，PrimeVue 走正常分支，
 * 面板与触发元素左对齐。
 */
export function installSelectOverlayFix(): void {
  if (typeof window === 'undefined' || typeof MutationObserver === 'undefined') return

  const OVERLAY_SELECTOR = '.p-select-overlay'
  const OWNER_ATTR = 'data-select-overlay-fix'

  /** 找到浮层对应的触发元素：PrimeVue 会把浮层挂在 body 上，用 aria-controls 反查 */
  function findTrigger(overlay: HTMLElement): HTMLElement | null {
    const id = overlay.id
    if (!id) return null
    const candidates = Array.from(
      document.querySelectorAll<HTMLElement>(`[aria-controls="${CSS.escape(id)}"]`)
    )
    return candidates[0] ?? null
  }

  function fitWidth(overlay: HTMLElement): void {
    if (overlay.hasAttribute(OWNER_ATTR)) return
    overlay.setAttribute(OWNER_ATTR, '1')

    const trigger = findTrigger(overlay)
    if (!trigger) return

    const triggerWidth = trigger.getBoundingClientRect().width
    if (triggerWidth <= 0) return

    const overlayWidth = overlay.getBoundingClientRect().width
    // 只在浮层明显比触发元素宽、且会超出视口右边缘时收窄
    const triggerLeft = trigger.getBoundingClientRect().left
    const viewportWidth = document.documentElement.clientWidth
    if (overlayWidth > triggerWidth && triggerLeft + overlayWidth > viewportWidth) {
      overlay.style.maxWidth = `${Math.floor(triggerWidth)}px`
    }
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of Array.from(mutation.addedNodes)) {
        if (!(node instanceof HTMLElement)) continue
        if (node.matches(OVERLAY_SELECTOR)) {
          fitWidth(node)
        } else {
          node.querySelectorAll<HTMLElement>(OVERLAY_SELECTOR).forEach(fitWidth)
        }
      }
    }
  })

  observer.observe(document.body, { childList: true, subtree: true })

  // 路由切换后浮层会被移除，但属性标记随元素一起消失，无需手动清理
}
