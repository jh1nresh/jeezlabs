export const SITE_URL = "https://www.jeezlabs.io";
export const SITE_X = "https://x.com/jeezlabsio";
export const SITE_TITLE = "JeezLabs — product lab & product index";
export const SITE_DESCRIPTION = "JeezLabs is a two-person product lab building and shipping small internet products, iOS apps, and agent and protocol experiments.";

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "JeezLabs",
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/`,
  contactPoint: { "@type": "ContactPoint", contactType: "General inquiries", url: `${SITE_URL}/contact` },
  sameAs: ["https://github.com/jh1nresh/jeezlabs", SITE_X],
};

export const savvyApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://savvy.jeezlabs.io/#app",
  name: "Savvy",
  alternateName: "Savvy — Turn Links Into Pins",
  applicationCategory: "TravelApplication",
  operatingSystem: "iOS, Web",
  url: "https://savvy.jeezlabs.io",
  downloadUrl: "https://apps.apple.com/app/savvy-turn-links-into-pins/id6769216556",
  installUrl: "https://apps.apple.com/app/savvy-turn-links-into-pins/id6769216556",
  description:
    "iOS app & web food/travel atlas that turns saved Instagram Reels, TikTok, Threads & Xiaohongshu links into map pins with ad-free creator consensus across Taipei, Shanghai & global cities.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  sameAs: [
    "https://savvy.jeezlabs.io",
    "https://apps.apple.com/app/savvy-turn-links-into-pins/id6769216556",
    "https://github.com/jh1nresh/SAV-E",
  ],
  creator: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "JeezLabs",
    url: `${SITE_URL}/`,
  },
  publisher: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "JeezLabs",
    url: `${SITE_URL}/`,
  },
};
