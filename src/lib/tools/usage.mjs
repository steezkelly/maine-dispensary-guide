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
      // Report by event name and page even without GA4 custom dimensions.
      if (action === 'tutorial_open' || action === 'example_open')
        window.gtag?.('event', 'mdg_' + action);
      if (action === 'complete' && (tool === 'towns' || tool === 'simulator'))
        window.gtag?.('event', 'mdg_calculator_complete');
    } catch {}
  };
}
