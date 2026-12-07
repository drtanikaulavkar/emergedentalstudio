"use client";

import {useEffect} from "react";
import {conversionForHref, trackAdsConversion} from "@/lib/adsConversions";

// Sends a Google Ads conversion when a visitor clicks any WhatsApp or phone link on the site.
export function AdsClickTracking() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!link) return;
      const conversion = conversionForHref(link.getAttribute("href") ?? "");
      if (conversion) trackAdsConversion(conversion);
    }

    document.addEventListener("click", handleClick, {capture: true});
    return () => document.removeEventListener("click", handleClick, {capture: true});
  }, []);

  return null;
}
