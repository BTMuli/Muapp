import { onMounted, onUnmounted, ref, watch } from "vue";

/** 总览与截图共用的轮播状态；非活动页、暂停、悬停、键盘聚焦时停止切换。 */
export function useAutoAdvance(
  count: () => number,
  enabled: () => boolean,
  interval: number,
) {
  const index = ref(0);
  const hovered = ref(false);
  const focused = ref(false);
  let timer: ReturnType<typeof setInterval> | undefined;

  watch(count, () => {
    index.value = 0;
  });

  onMounted(() => {
    timer = setInterval(() => {
      if (
        count() > 1 &&
        enabled() &&
        !hovered.value &&
        !focused.value &&
        !document.hidden
      )
        index.value = (index.value + 1) % count();
    }, interval);
  });
  onUnmounted(() => clearInterval(timer));

  return { index, hovered, focused };
}
