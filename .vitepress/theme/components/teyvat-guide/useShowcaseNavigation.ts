import { onMounted, onUnmounted, ref } from "vue";

/** 只管理滚动、键盘翻页和减少动态效果偏好，不包含页面内容。 */
export function useShowcaseNavigation() {
  const scroller = ref<HTMLElement>();
  const active = ref(0);
  const progress = ref(0);
  const reducedMotion = ref(false);
  let frame = 0;
  let wheelLockedUntil = 0;
  let motionQuery: MediaQueryList | undefined;

  const sectionElements = () => [
    ...(scroller.value?.querySelectorAll<HTMLElement>(".screen") || []),
  ];

  function go(index: number) {
    const elements = sectionElements();
    const element = elements[Math.max(0, Math.min(index, elements.length - 1))];
    if (!element || !scroller.value) return;
    scroller.value.scrollTo({
      top: element.offsetTop,
      behavior: reducedMotion.value ? "instant" : "smooth",
    });
  }

  function updateScroll() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (!scroller.value) return;
      const { scrollTop, clientHeight, scrollHeight } = scroller.value;
      const marker = scrollTop + clientHeight * 0.45;
      const index = sectionElements().findLastIndex(
        (element) => element.offsetTop <= marker,
      );
      active.value = Math.max(0, index);
      progress.value =
        scrollHeight > clientHeight
          ? (scrollTop / (scrollHeight - clientHeight)) * 100
          : 100;
    });
  }

  function onWheel(event: WheelEvent) {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      window.innerWidth < 900 ||
      Math.abs(event.deltaY) < 8 ||
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
    )
      return;
    const element = sectionElements()[active.value];
    if (
      !element ||
      !scroller.value ||
      element.offsetHeight > scroller.value.clientHeight + 2
    )
      return;
    event.preventDefault();
    if (performance.now() < wheelLockedUntil) return;
    wheelLockedUntil = performance.now() + 850;
    go(active.value + (event.deltaY > 0 ? 1 : -1));
  }

  function onKey(event: KeyboardEvent) {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      (event.target instanceof HTMLElement &&
        event.target.closest(
          "a, button, input, textarea, select, [contenteditable]",
        ))
    )
      return;
    const keys: Record<string, number> = {
      ArrowDown: active.value + 1,
      PageDown: active.value + 1,
      " ": active.value + 1,
      ArrowUp: active.value - 1,
      PageUp: active.value - 1,
      Home: 0,
      End: sectionElements().length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      go(keys[event.key]);
    }
  }

  function updateMotion() {
    reducedMotion.value = motionQuery?.matches ?? false;
  }

  onMounted(() => {
    motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
    updateMotion();
    motionQuery.addEventListener("change", updateMotion);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", updateScroll);
    updateScroll();
  });
  onUnmounted(() => {
    cancelAnimationFrame(frame);
    motionQuery?.removeEventListener("change", updateMotion);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", updateScroll);
  });

  return {
    scroller,
    active,
    progress,
    reducedMotion,
    go,
    updateScroll,
    onWheel,
  };
}
