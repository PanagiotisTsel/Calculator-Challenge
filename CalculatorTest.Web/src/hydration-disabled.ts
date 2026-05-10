export function disableHydrationIfPossible(): void {
  const w = window as unknown as Record<string, unknown>;
  const anyW = w as any;
  anyW.__ng_hydration__ = false;
  anyW.__ng_disable_hydration__ = true;
}

