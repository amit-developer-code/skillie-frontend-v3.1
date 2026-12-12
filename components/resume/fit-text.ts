/**
 * Shrink each single-line `[data-fit]` element inside `root` until its text
 * fits its box, down to half its CSS font size. Run it after every render and
 * again once web fonts have loaded, since it measures real text.
 */
export function fitText(root: HTMLElement | null) {
  root?.querySelectorAll<HTMLElement>("[data-fit]").forEach((el) => {
    el.style.fontSize = ""
    const base = parseFloat(getComputedStyle(el).fontSize)
    let size = base
    while (el.scrollWidth > el.clientWidth + 0.5 && size > base * 0.5) {
      size -= 0.25
      el.style.fontSize = `${size}px`
    }
  })
}
