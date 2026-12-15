// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "prorestoration",
  displayName: "ProRestoration Services",
  shortName: "ProRestoration",
  legalName: "ProRestoration Services Inc.",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "ProRestoration Services Inc",
  domain: "prorestorationca.com",
  canonicalUrl: "https://prorestorationca.com",
  phone: "(661) 393-9306",
  phoneRaw: "+16613939306",
  hideMobileHeaderCall: false,
  // A2P/SMS-registration legal entity. When set, the estimate forms render
  // the carrier-compliant consent checkbox naming this entity (exact wording
  // matters to reviewers — do not paraphrase). Empty = generic consent only.
  smsConsentEntity: "",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(661) 438-0258",
  trackingPhoneRaw: "+16614380258",
  email: "",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "",
  primaryCity: "Bakersfield",
  primaryState: "CA",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Bakersfield, CA & Kern County",
  serviceRegionDetail: "Oildale, Shafter, Delano, Taft, Arvin, Tehachapi, Lake Isabella and nearby towns",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Bakersfield",
  addressState: "CA",
  streetAddress: "3556 Bowman Ct Suite B",
  postalCode: "93308",
  lat: "35.392",
  lng: "-119.09",
  placeId: "ChIJH_3NClVC6oAR3mxvd5xofrQ",
  googleCid: "13005947795120549086",
  imagesBase: "https://images.prorestorationca.com",
  googleMapsApiKey: "AIzaSyDrYnSuDu-hFvKHEcQCjwb-zsMebInPneU",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-LQE0DXHG08",
  clarityProjectId: "zmci6hkrhs",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["960566"] as string[],
  licenseAuthority: "Contractors State License Board (CSLB), State of California",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC Certified", "EPA Lead-Safe Certified Firm", "BBB Accredited"] as string[],
  trustBadges: [] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/1756f55702cc4133c7b8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/131a3fa300222e740cf1.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/7bb656d3f8154c41d568.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/ce5c7cd70e3a20d7110e.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/26263bb073a3c6e62056.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/f2038a1fa46ad8d357ac.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/a8a3d4f8f5dbd0651041.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/977b557e872d39c4052d.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/f784bd591cb571011675.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/4d29dd6baee74f72c6b4.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/48a9f6dab151cced4733.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/5c456df6d2005ddd497a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/d27011e2f496ca72841b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/51f44fbad1f35f368312.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/775d323e586c37ac2346.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/0e4e404b4a1dfd65b332.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/62789f7038cd671a03e4.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/27b99494e5131e91909a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/fe7e5842cdfe4127e563.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/b1a58cb387dc77bf198c.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/07b07bedc1d1a3cecf73.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/2541f58541e377109a07.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/86c2dfea0cb9bebc7274.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1779551010975/site-gallery/8c2e9e1beee67723259e.jpg"] as string[],
  sameAsUrls: ["https://www.google.com/maps?cid=13005947795120549086", "https://www.facebook.com/prorestorationservices", "https://www.yelp.com/biz/prorestoration-services-bakersfield-3", "https://www.bing.com/maps?ss=ypid.YN415B85C2894CF025"] as string[],
  awards: [{"name": "Best Fire Damage Restoration Services in Bakersfield, CA", "year": "2026", "category": "Fire Damage Restoration", "organizer": "Expertise.com", "url": "https://www.expertise.com/home-improvement/fire-damage-restoration/california/bakersfield", "kind": "list", "text": "Rated one of the best fire damage restoration services in Bakersfield, CA by Expertise.com (2026)", "badge": "Top Rated 2026", "sealTitle": "One of the best fire damage restoration services in Bakersfield, CA", "sealSub": "Rated by Expertise.com \u00b7 2026", "cardTitle": "Rated one of the best fire damage restoration services in Bakersfield, CA"}] as { name: string; year?: string | number; category?: string; organizer?: string; url?: string; image?: string; short?: string; kind?: string; text?: string; badge?: string; sealTitle?: string; sealSub?: string; cardTitle?: string }[],
  awardsSection: {"headline": "Rated One of the Best in Bakersfield", "intro": "Independent recognition from Expertise.com."} as { headline: string; intro: string },
  credentials: [{"name": "Contractor License", "kind": "license", "number": "960566", "authority": "Contractors State License Board (CSLB), State of California", "state": "CA", "url": "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/CheckLicense.aspx", "holder": "company"}, {"name": "IICRC Certified", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "EPA Lead-Safe Certified Firm", "kind": "certification", "authority": "U.S. EPA", "holder": "company"}, {"name": "BBB Accredited", "kind": "certification", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in CA (#960566)"}, {"text": "IICRC Certified"}, {"text": "EPA Lead-Safe Certified Firm"}, {"text": "BBB Accredited"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.8",
  gbpReviewCount: "144",
  gbpReviews: [
    { author: "Diane", rating: 5, text: "On this rainy day, Jack came to my rescue. My backyard was totally flooded and lapping at the patio. He hooked my sump pump up and made sure all was working. He was professional, friendly and extremely helpful. I can't thank him enough. Diane Lobre", when: "December 2026" },
    { author: "Donna", rating: 5, text: "The crew did a wonderful job cleaning up from our septic back up. . Thank you", when: "November 2026" },
    { author: "Jon", rating: 5, text: "Jack has been in the restoration business for decades. He utilized his expertise to help us with 2 separate and difficult issues. He represents his company with wise honest counsel. If not satisfied, he will make it right. I highly recommend their services.", when: "November 2026" },
    { author: "Logan", rating: 5, text: "In bakersfield I learned that a musty smell behind a washer isn't always just dirty laundry, prorestoration services said 'if it comes back after cleaning there's probably moisture feeding it somewhere you can't see.' I'd check behind appliances now before assuming it's nothing.", when: "November 2026" },
    { author: "Tammie", rating: 5, text: "Excellent service & work done in a timely manner", when: "November 2026" },
    { author: "Sonia", rating: 5, text: "Pro restoration services is very responsive and honest and very professional, I highly recommend them.", when: "November 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Bakersfield, CA.",
  // optional custom insurance positioning line (Hero renders only when set)
  insuranceTrustLine: "",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "ProRestoration Services serves Bakersfield and the surrounding CA area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
