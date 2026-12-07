// Google Ads conversion actions for account AW-11461978643.
// Labels come from Google Ads > Goals > Conversions > (action) > Tag setup.
export const GOOGLE_ADS_ID = "AW-11461978643";

export const adsConversionLabels = {
  whatsappClick: "ZObMCKed95UZEJPUv9kq", // "Click on Whatsapp Widget on website"
  phoneClick: "3zUUCOnX9ZUZEJPUv9kq", // "Phone call clicks on Website"
  bookingForm: "5s3PCJGI8ZUZEJPUv9kq" // "Book An Appointment"
} as const;

export type AdsConversion = keyof typeof adsConversionLabels;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackAdsConversion(conversion: AdsConversion) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "conversion", {send_to: `${GOOGLE_ADS_ID}/${adsConversionLabels[conversion]}`});
}

export function conversionForHref(href: string): AdsConversion | null {
  if (href.startsWith("tel:")) return "phoneClick";
  if (/^https?:\/\/(api\.)?wa\.me\//i.test(href) || /^https?:\/\/(api|web)\.whatsapp\.com\//i.test(href)) {
    return "whatsappClick";
  }
  return null;
}
