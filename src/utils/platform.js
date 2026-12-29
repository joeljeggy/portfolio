// Show the right shortcut hint for the visitor's OS: ⌘K on Apple devices, Ctrl K elsewhere.
const isApple =
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');

export const shortcutLabel = isApple ? '⌘K' : 'Ctrl K';
