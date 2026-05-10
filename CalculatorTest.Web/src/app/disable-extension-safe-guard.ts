export function waitForDomReadyThen<T>(fn: () => T, attempts = 10, delayMs = 100): T | undefined {
  if (typeof document === 'undefined') return fn();

  for (let i = 0; i < attempts; i++) {
    const appRoot = document.querySelector('app-root');
    // If app-root exists (or DOM is ready), run.
    if (appRoot || document.readyState === 'interactive' || document.readyState === 'complete') {
      try {
        return fn();
      } catch {
      }
    }
    break;
  }

  //retry asynchronously.
  setTimeout(() => {
    try {
      fn();
    } catch {
    }
  }, delayMs);

  return undefined;
}

