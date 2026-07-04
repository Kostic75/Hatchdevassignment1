let hideTimer: ReturnType<typeof setTimeout> | undefined;

export function showToast(el: HTMLElement, message: string): void {
  el.textContent = message;
  el.classList.add('show');
  if (hideTimer) clearTimeout(hideTimer);
  hideTimer = setTimeout(() => el.classList.remove('show'), 2200);
}
