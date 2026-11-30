/**
 * Google Analytics 4 utility for SPA page tracking.
 *
 * The gtag.js script is loaded in index.html with `send_page_view: false`,
 * so we manually fire page_view events on every SPA navigation to get
 * accurate page-level reporting in GA4.
 */

// Measurement ID — must match the one in index.html
const GA_MEASUREMENT_ID = 'G-GY1X1PKQV2';

// Type-safe reference to the global gtag function injected by the snippet
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

/**
 * Send a virtual page_view event to GA4.
 *
 * @param path  - The virtual page path, e.g. "/resume"
 * @param title - The page title shown in GA4 reports
 */
export function trackPageView(path: string, title: string): void {
  if (typeof window.gtag !== 'function') return;

  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: path,
    page_title: title,
  });
}

/**
 * Send a custom GA4 event.
 *
 * @param eventName - Event name, e.g. "generate_resume"
 * @param params    - Optional event parameters
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window.gtag !== 'function') return;

  window.gtag('event', eventName, params);
}
