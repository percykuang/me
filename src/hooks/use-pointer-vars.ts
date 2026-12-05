import { useCallback, type PointerEvent } from "react";

/** 把鼠标在元素内的位置写进 CSS 变量 --x / --y，供径向渐变高光使用。 */
export function usePointerVars<T extends HTMLElement>() {
  return useCallback((event: PointerEvent<T>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--y", `${event.clientY - rect.top}px`);
  }, []);
}
