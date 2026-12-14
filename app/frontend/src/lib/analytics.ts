/** Sends a GA4 event when Google Analytics is configured (site.config.json → ga4_measurement_id). */
export const track = (event: string, params: Record<string, unknown> = {}) => {
  try {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    w.gtag?.('event', event, params);
  } catch {
    /* analytics must never break the page */
  }
};
