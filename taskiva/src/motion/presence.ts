export function openSurface(el: HTMLElement | undefined, reduced: boolean): void {
  if (!el) return;
  el.classList.remove("is-closing");
  el.classList.add("is-open");
  if (reduced) el.style.transition = "none";
}

export function closeSurface(
  el: HTMLElement | undefined,
  reduced: boolean,
  durationMs: number,
  done: () => void,
): void {
  if (!el) {
    done();
    return;
  }
  el.classList.remove("is-open");
  if (reduced) {
    el.classList.remove("is-closing");
    done();
    return;
  }
  el.classList.add("is-closing");
  window.setTimeout(() => {
    el.classList.remove("is-closing");
    done();
  }, durationMs);
}
