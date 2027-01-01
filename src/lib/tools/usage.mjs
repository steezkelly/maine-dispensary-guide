// The layout installs a no-op before consent and when privacy signals block analytics.
// Only fixed event values belong here. Do not forward DOM events or user input.
export function usage(tool) {
  const seen = new Set();
  return (action) => {
    const repeatable = ['download', 'directions', 'copy_link', 'correction'].includes(action);
    if (!repeatable && seen.has(action)) return;
    seen.add(action);
    try {
      window.gtag?.('event', 'mdg_tool', { tool, action });
    } catch {}
  };
}
