import { ARTIST_PORTRAIT_IMAGE } from './seedArtworks';
import { SiteContent } from '../types/content';

/** The copy the site ships with. Saved edits are merged on top of this. */
export const DEFAULT_CONTENT: SiteContent = {
  site: {
    brandName: 'Xtra',
    heroLabel: 'Fashion Digital Illustration · Issue 2026',
    tagline: 'Editorial silhouettes shaped by ink, drape, and contemporary character.',
    navCtaLabel: 'Inquire',
    showAdminLink: true,
    mobileMenuLeft: 'Fashion Illustration',
    footerEyebrow: 'Fashion Digital Illustration & Editorial Atelier',
    footerQuote: 'Ink, drape & the quiet gesture — drawn between London and Lagos.',
    footerLocation: 'London & Lagos · Editorial Fashion Illustration',
    copyright: '© 2026 Xtra Atelier. All rights reserved.',
  },
  seo: {
    home: {
      title: 'Xtra — Fashion Digital Illustration & Editorial Atelier',
      description:
        'Editorial fashion digital illustration portfolio for Xtra. Explore couture plates, character studies, and bespoke brand commissions.',
    },
    work: {
      title: 'Selected Work — Xtra Fashion Illustration',
      description:
        'Browse Xtra’s complete fashion digital illustration archive across Editorial, Fashion Design, Character, and Personal series.',
    },
    about: {
      title: 'About Xtra — Fashion Digital Illustrator',
      description:
        'Meet Xtra, a London and Lagos-based fashion digital illustrator specializing in editorial couture spreads, tools, and exhibitions.',
    },
    services: {
      title: 'Services & Commissions — Xtra Fashion Illustration',
      description:
        'Commission bespoke editorial spreads, lookbook silhouette design, character key art, and live runway illustration from Xtra.',
    },
    contact: {
      title: 'Contact & Commissions — Xtra Fashion Illustration',
      description:
        'Inquire about editorial fashion illustration, lookbook design, character key art, or private commissions with Xtra.',
    },
  },
  home: {
    heroCtaLabel: 'Explore Portfolio',
    heroPlateCount: 7,
    staticHeroTitle: 'Atelier Monograph',
    staticHeroText:
      'Bespoke magazine spreads, lookbook silhouette studies, and character campaigns crafted across London and Lagos.',
    marqueeItems: ['Fashion', 'Illustration', 'Design', 'Editorial', 'Silhouette', 'Character'],
    manifestoLabel: 'Manifesto',
    manifesto:
      'Xtra draws the way fabric moves — {1} in ink, in gouache, in one unbroken line. Every plate begins as a silhouette {2} and ends as a story you can almost wear.',
    galleryEyebrow: 'Featured Plates',
    galleryTitle: 'Selected *Works*',
    galleryBlurb:
      'Keep scrolling — the archive unfolds sideways. Tap or click any plate to open it.',
    galleryArchiveLabel: 'Full archive',
    bentoEyebrow: 'The Atelier',
    bentoHeading: 'What gets *drawn* here',
    bentoLink: 'Commissions & rates',
    statLabel: 'In the archive',
    statCaption: 'plates & counting',
    clientsLabel: 'Selected clients',
    portraitEyebrow: 'The Illustrator',
    portraitLine1: 'Line, fabric',
    portraitLine2: '& quiet gesture',
    portraitBlurb:
      'Xtra works at the intersection of haute couture linework and tactile digital gouache — translating wool weight, bias-cut silk, and runway poise into enduring editorial plates.',
    portraitImage: ARTIST_PORTRAIT_IMAGE,
    portraitAlt: 'Xtra in her sunlit digital illustration studio',
    bioButton: 'Read full bio',
    ratesButton: 'Commissions & rates',
    ctaEyebrow: '2026 Commissions Open',
    ctaHeading: 'Have an *editorial* spread or capsule lookbook in *mind?*',
    ctaBlurb:
      'Available for print publications, campaign key visuals, and bespoke fashion houses worldwide.',
    ctaButton: 'Start a commission',
    ctaMarquee: ['Commissions', 'Open', 'Now'],
  },
  about: {
    eyebrow: 'About the Illustrator',
    heading: 'Line, Fabric & Quiet Gesture',
    bio: [
      'Xtra is a fashion digital illustrator whose practice bridges traditional haute couture portraiture and tactile digital craft. Trained in womenswear pattern cutting before turning to full-time illustration, she draws garments from the inside out—respecting seam tension, shoulder pitch, and the quiet fall of cloth.',
      'Working between London and Lagos, her commissions span editorial spreads, pre-production collection lookbooks, eyewear and beauty character campaigns, and live runway dispatches. Each plate begins with rapid gesture studies before layering calligraphic ink contours, gouache washes, and archival cold-press texture.',
    ],
    portraitImage: ARTIST_PORTRAIT_IMAGE,
    portraitAlt: 'Xtra working with a digital stylus in her sunlit atelier',
    captionLeft: 'Atelier Desk, Natural Light',
    captionRight: 'London · Lagos',
    toolsHeading: 'Tools & Software',
    clientsHeading: 'Selected Collaborators',
    exhibitionsEyebrow: 'Exhibitions & Press',
    exhibitionsHeading: 'Selected Features',
    servicesLinkLabel: 'View Commission Services',
    exhibitions: [
      { year: '2026', title: 'New Lines in Contemporary Couture', venue: 'Somerset House Print Salon', location: 'London' },
      { year: '2025', title: 'Cloth & Ink: Digital Fashion Monograph', venue: 'Alára Gallery Pop-Up', location: 'Lagos' },
      { year: '2024', title: 'Emerging Editorial Illustrators Annual', venue: 'Maison Européenne Showcase', location: 'Paris' },
      { year: '2024', title: 'Runway Dispatches Feature (Issue 18)', venue: 'The Fashion Illustration Journal', location: 'Print Feature' },
    ],
    ctaHeading: 'Commission an Illustration',
    ctaText: 'Explore selected plates or reach out with your editorial brief.',
    ctaPrimary: 'View Portfolio',
    ctaSecondary: 'Get in Touch',
  },
  tools: [
    'Procreate',
    'Adobe Photoshop',
    'Clip Studio Paint',
    'Wacom Cintiq Pro 24',
    'CLO 3D Garment Drape',
    'Adobe InDesign',
  ],
  clients: [
    'Atelier Monograph',
    'Maison Lumière',
    'Cura Outerwear',
    'Soirée Eyewear',
    'Lagos Fashion Week',
    'Drapers Studio',
  ],
  services: {
    eyebrow: 'Services & Commissions',
    heading: 'Editorial Offerings & Process',
    quoteButton: 'Request a Quote',
    items: [
      {
        title: 'Editorial & Magazine Spreads',
        summary:
          'Expressive full-bleed fashion illustrations and spot vignettes tailored for print issues, digital essays, and seasonal style guides.',
        deliverables: '300 DPI print-ready CMYK & web masters, layered PSD/TIFF',
        startingRate: 'From £650 / plate',
      },
      {
        title: 'Collection & Lookbook Design',
        summary:
          'Pre-production silhouette studies, illustrated lookbook sheets, and textile drape callouts for independent designers and fashion houses.',
        deliverables: 'Annotated flats, fabric swatches, seasonal color stories',
        startingRate: 'From £1,400 / capsule',
      },
      {
        title: 'Character & Campaign Key Art',
        summary:
          'Distinctive stylized figures and portrait series crafted for beauty launches, eyewear capsules, packaging, and social storytelling.',
        deliverables: 'Hero key visuals, social aspect crops, style frames',
        startingRate: 'From £950 / visual',
      },
      {
        title: 'Live Runway & Event Sketching',
        summary:
          'Rapid digital portraiture and front-row silhouette capture delivered in real time for VIP guests, presentations, and press kits.',
        deliverables: 'Same-day illustrated guest portraits & social assets',
        startingRate: 'From £1,200 / session',
      },
    ],
    processEyebrow: 'Studio Workflow',
    processHeading: 'From Brief to Archival Delivery',
    steps: [
      { title: 'Brief & Moodboard', detail: 'Share collection references, garment silhouettes, palette direction, publication specs, and target delivery dates.' },
      { title: 'Silhouette Sketches', detail: 'Review 2–3 loose composition thumbnails exploring posture, framing, and editorial energy before committing to linework.' },
      { title: 'Color & Texture Pass', detail: 'Ink contours, gouache washes, and textile grain are built cleanly with one structured round of refinement notes.' },
      { title: 'Final Delivery', detail: 'High-resolution archival files packaged for print, web, and campaign rollout with clear licensing documentation.' },
    ],
    bannerHeading: 'Custom Licensing & Multi-Plate Packages',
    bannerText:
      'Rates adjust based on print run, exclusivity window, and turnaround schedule. Share your brief for an itemized estimate within 48 hours.',
    bannerButton: 'Request a Quote',
  },
  work: {
    eyebrow: 'Portfolio Archive',
    heading: 'Selected Work',
    categories: ['Editorial', 'Fashion Design', 'Character', 'Personal'],
    emptyTitle: 'No plates in this category yet.',
    emptyText: 'Select another category to keep browsing.',
  },
  contact: {
    eyebrow: 'Contact & Inquiries',
    heading: 'Commission a New Silhouette',
    intro:
      'Available for autumn/winter editorial commissions, lookbook direction, character key art, and private portraiture.',
    email: 'studio@xtra-illustration.com',
    instagramHandle: '@xtra.atelier',
    whatsappNumber: '447700900123',
    whatsappLabel: 'WhatsApp Studio Desk',
    socials: [],
    projectTypes: [
      'Editorial Spread',
      'Fashion Design & Lookbook',
      'Character & Campaign Key Art',
      'Live Runway Sketching',
      'Private Commission',
    ],
    responseNote: 'Direct studio response within 48 hours.',
    successTitle: 'Inquiry Received',
    successText:
      'Thank you for reaching out. Xtra reviews new commission briefs within two business days.',
  },
};
