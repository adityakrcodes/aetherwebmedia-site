/** Ad and analytics tracking: which ad brought a visitor, and the events the ad platforms optimise for. */

type Tracker = (...args: unknown[]) => void;
type Trackers = { gtag?: Tracker; fbq?: Tracker };

const AD_PARAM = /^(utm_\w+|gclid|gbraid|wbraid|fbclid)$/;
const KEY = "ad-params";

/** Keeps the ad parameters of the landing URL for this tab, since moving to another page drops them. */
export function rememberAdClick() {
  const params = [...new URLSearchParams(location.search)].filter(([key]) => AD_PARAM.test(key));
  if (!params.length) return;
  try {
    sessionStorage.setItem(KEY, new URLSearchParams(params).toString());
  } catch {
    // Storage is blocked: the lead still sends, without its ad.
  }
}

/** The current page's URL with the remembered ad parameters, so a lead in the workspace shows the ad behind it. */
export function leadPage() {
  const url = new URL(location.href);
  try {
    for (const [key, value] of new URLSearchParams(sessionStorage.getItem(KEY) ?? "")) {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    }
  } catch {
    // Storage is blocked.
  }
  return url.href;
}

/** A client enquiry was sent. This is the conversion Google Ads and Meta Ads bid on, so nothing else may fire it. */
export function trackLead(form: string, services: string[]) {
  const { gtag, fbq } = window as unknown as Trackers;
  gtag?.("event", "generate_lead", { form, services: services.join(", ") });
  fbq?.("track", "Lead", { content_name: form });
}

/** A job application was sent. Kept apart from leads, so ads never optimise for applicants. */
export function trackApplication(form: string) {
  (window as unknown as Trackers).gtag?.("event", "job_application", { form });
}
