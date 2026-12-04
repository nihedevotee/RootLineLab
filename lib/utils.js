/**
 * Simple conditional classnames combiner
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

/**
 * Format a number to padded string, e.g. 1 -> "01"
 */
export function padNumber(num) {
  return String(num).padStart(2, '0');
}

export function wrapDialogFocus(event) {
  if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;

  const controls = Array.from(event.currentTarget.querySelectorAll('a[href], button:not([disabled])'))
    .filter((element) => element.getClientRects().length > 0);
  const first = controls.at(0);
  const last = controls.at(-1);
  if (event.shiftKey ? document.activeElement !== first : document.activeElement !== last) return;

  event.preventDefault();
  (event.shiftKey ? last : first)?.focus();
}
