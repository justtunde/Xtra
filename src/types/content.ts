export interface PageSeo {
  title: string;
  description: string;
}

export interface ServiceItem {
  title: string;
  summary: string;
  deliverables: string;
  startingRate: string;
}

export interface ProcessItem {
  title: string;
  detail: string;
}

export interface ExhibitionItem {
  year: string;
  title: string;
  venue: string;
  location: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

/**
 * Every piece of editable site copy lives here. Text fields that accept
 * `*emphasis*` render the wrapped words in italic (and clay on some headings).
 */
export interface SiteContent {
  site: {
    brandName: string;
    heroLabel: string;
    tagline: string;
    navCtaLabel: string;
    showAdminLink: boolean;
    mobileMenuLeft: string;
    footerEyebrow: string;
    footerQuote: string;
    footerLocation: string;
    copyright: string;
  };
  seo: {
    home: PageSeo;
    work: PageSeo;
    about: PageSeo;
    services: PageSeo;
    contact: PageSeo;
  };
  home: {
    heroCtaLabel: string;
    heroPlateCount: number;
    staticHeroTitle: string;
    staticHeroText: string;
    marqueeItems: string[];
    manifestoLabel: string;
    /** words; `{1}` and `{2}` insert artwork thumbnails */
    manifesto: string;
    galleryEyebrow: string;
    galleryTitle: string;
    galleryBlurb: string;
    galleryArchiveLabel: string;
    bentoEyebrow: string;
    bentoHeading: string;
    bentoLink: string;
    statLabel: string;
    statCaption: string;
    clientsLabel: string;
    portraitEyebrow: string;
    portraitLine1: string;
    portraitLine2: string;
    portraitBlurb: string;
    portraitImage: string;
    portraitAlt: string;
    bioButton: string;
    ratesButton: string;
    ctaEyebrow: string;
    ctaHeading: string;
    ctaBlurb: string;
    ctaButton: string;
    ctaMarquee: string[];
  };
  about: {
    eyebrow: string;
    heading: string;
    bio: string[];
    portraitImage: string;
    portraitAlt: string;
    captionLeft: string;
    captionRight: string;
    toolsHeading: string;
    clientsHeading: string;
    exhibitionsEyebrow: string;
    exhibitionsHeading: string;
    servicesLinkLabel: string;
    exhibitions: ExhibitionItem[];
    ctaHeading: string;
    ctaText: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  tools: string[];
  clients: string[];
  services: {
    eyebrow: string;
    heading: string;
    quoteButton: string;
    items: ServiceItem[];
    processEyebrow: string;
    processHeading: string;
    steps: ProcessItem[];
    bannerHeading: string;
    bannerText: string;
    bannerButton: string;
  };
  work: {
    eyebrow: string;
    heading: string;
    categories: string[];
    emptyTitle: string;
    emptyText: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    email: string;
    instagramHandle: string;
    whatsappNumber: string;
    whatsappLabel: string;
    socials: SocialLink[];
    projectTypes: string[];
    responseNote: string;
    successTitle: string;
    successText: string;
  };
}
