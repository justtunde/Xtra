import React from 'react';
import { SiteContent } from '../../types/content';
import {
  AreaField,
  Card,
  Grid,
  ImageField,
  NumberField,
  ObjectList,
  StringList,
  TextField,
  ToggleField,
} from './fields';

export interface TabProps {
  c: SiteContent;
  set: (fn: (draft: SiteContent) => void) => void;
}

const EMPH = 'Wrap words in *stars* to make them italic.';

export const HomeTab: React.FC<TabProps> = ({ c, set }) => {
  const h = c.home;
  return (
    <div className="space-y-6">
      <Card title="Hero" hint="The big 3D opening. The plates it flies through are your Featured artworks, in gallery order.">
        <TextField label="Small label (top-left)" value={c.site.heroLabel} onChange={(v) => set((d) => void (d.site.heroLabel = v))} />
        <AreaField label="Tagline" value={c.site.tagline} onChange={(v) => set((d) => void (d.site.tagline = v))} rows={2} />
        <TextField label="Button text" value={h.heroCtaLabel} onChange={(v) => set((d) => void (d.home.heroCtaLabel = v))} />
        <NumberField label="Number of plates in the 3D fly-through" min={3} max={7} value={h.heroPlateCount} onChange={(v) => set((d) => void (d.home.heroPlateCount = v))} hint="The last one becomes the big finale plate." />
        <Grid>
          <TextField label="Simple-hero card title" value={h.staticHeroTitle} onChange={(v) => set((d) => void (d.home.staticHeroTitle = v))} hint="Shown only when 3D is unavailable or reduced motion is on." />
          <AreaField label="Simple-hero card text" rows={2} value={h.staticHeroText} onChange={(v) => set((d) => void (d.home.staticHeroText = v))} />
        </Grid>
        <StringList label="Scrolling words band" items={h.marqueeItems} onChange={(v) => set((d) => void (d.home.marqueeItems = v))} addLabel="Add word" />
      </Card>

      <Card title="Manifesto" hint="The big statement that reveals word by word.">
        <TextField label="Small label" value={h.manifestoLabel} onChange={(v) => set((d) => void (d.home.manifestoLabel = v))} />
        <AreaField label="Statement" rows={4} value={h.manifesto} onChange={(v) => set((d) => void (d.home.manifesto = v))} hint="Type {1} or {2} where you want a small picture of the 1st or 2nd artwork to appear in the sentence." />
      </Card>

      <Card title="Selected works strip">
        <TextField label="Small label" value={h.galleryEyebrow} onChange={(v) => set((d) => void (d.home.galleryEyebrow = v))} />
        <TextField label="Heading" value={h.galleryTitle} onChange={(v) => set((d) => void (d.home.galleryTitle = v))} hint={EMPH} />
        <AreaField label="Short intro" rows={2} value={h.galleryBlurb} onChange={(v) => set((d) => void (d.home.galleryBlurb = v))} />
        <TextField label="Closing circle text" value={h.galleryArchiveLabel} onChange={(v) => set((d) => void (d.home.galleryArchiveLabel = v))} />
      </Card>

      <Card title="Services overview" hint="The first four services (edit them on the Services tab), your tools and your clients appear here.">
        <TextField label="Small label" value={h.bentoEyebrow} onChange={(v) => set((d) => void (d.home.bentoEyebrow = v))} />
        <TextField label="Heading" value={h.bentoHeading} onChange={(v) => set((d) => void (d.home.bentoHeading = v))} hint={EMPH} />
        <TextField label="Link text" value={h.bentoLink} onChange={(v) => set((d) => void (d.home.bentoLink = v))} />
        <Grid cols={3}>
          <TextField label="Counter label" value={h.statLabel} onChange={(v) => set((d) => void (d.home.statLabel = v))} />
          <TextField label="Counter caption" value={h.statCaption} onChange={(v) => set((d) => void (d.home.statCaption = v))} />
          <TextField label="Clients label" value={h.clientsLabel} onChange={(v) => set((d) => void (d.home.clientsLabel = v))} />
        </Grid>
      </Card>

      <Card title="Illustrator portrait section">
        <TextField label="Small label" value={h.portraitEyebrow} onChange={(v) => set((d) => void (d.home.portraitEyebrow = v))} />
        <Grid>
          <TextField label="Big line 1" value={h.portraitLine1} onChange={(v) => set((d) => void (d.home.portraitLine1 = v))} />
          <TextField label="Big line 2 (clay colour)" value={h.portraitLine2} onChange={(v) => set((d) => void (d.home.portraitLine2 = v))} />
        </Grid>
        <AreaField label="Paragraph" rows={3} value={h.portraitBlurb} onChange={(v) => set((d) => void (d.home.portraitBlurb = v))} />
        <ImageField label="Portrait" value={h.portraitImage} onChange={(v) => set((d) => void (d.home.portraitImage = v))} />
        <TextField label="Portrait description (for screen readers)" value={h.portraitAlt} onChange={(v) => set((d) => void (d.home.portraitAlt = v))} />
        <Grid>
          <TextField label="Button 1" value={h.bioButton} onChange={(v) => set((d) => void (d.home.bioButton = v))} />
          <TextField label="Button 2" value={h.ratesButton} onChange={(v) => set((d) => void (d.home.ratesButton = v))} />
        </Grid>
      </Card>

      <Card title="Closing call to action">
        <TextField label="Small label" value={h.ctaEyebrow} onChange={(v) => set((d) => void (d.home.ctaEyebrow = v))} />
        <AreaField label="Headline" rows={2} value={h.ctaHeading} onChange={(v) => set((d) => void (d.home.ctaHeading = v))} hint={`${EMPH} Starred words turn italic and clay-coloured.`} />
        <AreaField label="Paragraph" rows={2} value={h.ctaBlurb} onChange={(v) => set((d) => void (d.home.ctaBlurb = v))} />
        <TextField label="Button text" value={h.ctaButton} onChange={(v) => set((d) => void (d.home.ctaButton = v))} />
        <StringList label="Scrolling words band" items={h.ctaMarquee} onChange={(v) => set((d) => void (d.home.ctaMarquee = v))} addLabel="Add word" />
      </Card>
    </div>
  );
};

export const AboutTab: React.FC<TabProps> = ({ c, set }) => {
  const a = c.about;
  return (
    <div className="space-y-6">
      <Card title="About page">
        <TextField label="Small label" value={a.eyebrow} onChange={(v) => set((d) => void (d.about.eyebrow = v))} />
        <TextField label="Heading" value={a.heading} onChange={(v) => set((d) => void (d.about.heading = v))} />
        <StringList label="Biography paragraphs" multiline items={a.bio} onChange={(v) => set((d) => void (d.about.bio = v))} addLabel="Add paragraph" hint="The first letter of the first paragraph becomes a large drop-cap." />
        <ImageField label="Portrait" value={a.portraitImage} onChange={(v) => set((d) => void (d.about.portraitImage = v))} />
        <TextField label="Portrait description (for screen readers)" value={a.portraitAlt} onChange={(v) => set((d) => void (d.about.portraitAlt = v))} />
        <Grid>
          <TextField label="Caption (left)" value={a.captionLeft} onChange={(v) => set((d) => void (d.about.captionLeft = v))} />
          <TextField label="Caption (right)" value={a.captionRight} onChange={(v) => set((d) => void (d.about.captionRight = v))} />
        </Grid>
      </Card>

      <Card title="Tools & collaborators" hint="Also shown in the services overview on the home page.">
        <TextField label="Tools heading" value={a.toolsHeading} onChange={(v) => set((d) => void (d.about.toolsHeading = v))} />
        <StringList label="Tools & software" items={c.tools} onChange={(v) => set((d) => void (d.tools = v))} addLabel="Add tool" />
        <TextField label="Collaborators heading" value={a.clientsHeading} onChange={(v) => set((d) => void (d.about.clientsHeading = v))} />
        <StringList label="Clients & collaborators" items={c.clients} onChange={(v) => set((d) => void (d.clients = v))} addLabel="Add client" />
      </Card>

      <Card title="Exhibitions & press">
        <Grid>
          <TextField label="Small label" value={a.exhibitionsEyebrow} onChange={(v) => set((d) => void (d.about.exhibitionsEyebrow = v))} />
          <TextField label="Heading" value={a.exhibitionsHeading} onChange={(v) => set((d) => void (d.about.exhibitionsHeading = v))} />
        </Grid>
        <TextField label="Link text" value={a.servicesLinkLabel} onChange={(v) => set((d) => void (d.about.servicesLinkLabel = v))} />
        <ObjectList
          label="Features"
          items={a.exhibitions}
          onChange={(v) => set((d) => void (d.about.exhibitions = v))}
          newItem={() => ({ year: String(new Date().getFullYear()), title: '', venue: '', location: '' })}
          title={(x) => x.title}
          addLabel="Add feature"
        >
          {(x, p) => (
            <>
              <Grid>
                <TextField label="Year" value={x.year} onChange={(v) => p({ year: v })} />
                <TextField label="Title" value={x.title} onChange={(v) => p({ title: v })} />
              </Grid>
              <Grid>
                <TextField label="Venue / publication" value={x.venue} onChange={(v) => p({ venue: v })} />
                <TextField label="Location" value={x.location} onChange={(v) => p({ location: v })} />
              </Grid>
            </>
          )}
        </ObjectList>
      </Card>

      <Card title="Bottom of the About page">
        <TextField label="Heading" value={a.ctaHeading} onChange={(v) => set((d) => void (d.about.ctaHeading = v))} />
        <AreaField label="Text" rows={2} value={a.ctaText} onChange={(v) => set((d) => void (d.about.ctaText = v))} />
        <Grid>
          <TextField label="Button 1" value={a.ctaPrimary} onChange={(v) => set((d) => void (d.about.ctaPrimary = v))} />
          <TextField label="Button 2" value={a.ctaSecondary} onChange={(v) => set((d) => void (d.about.ctaSecondary = v))} />
        </Grid>
      </Card>
    </div>
  );
};

export const ServicesTab: React.FC<TabProps> = ({ c, set }) => {
  const s = c.services;
  return (
    <div className="space-y-6">
      <Card title="Services page header">
        <TextField label="Small label" value={s.eyebrow} onChange={(v) => set((d) => void (d.services.eyebrow = v))} />
        <TextField label="Heading" value={s.heading} onChange={(v) => set((d) => void (d.services.heading = v))} />
        <TextField label="Quote button text" value={s.quoteButton} onChange={(v) => set((d) => void (d.services.quoteButton = v))} />
      </Card>

      <Card title="Services" hint="Numbers are added automatically. The first four also appear on the home page.">
        <ObjectList
          label="Services offered"
          items={s.items}
          onChange={(v) => set((d) => void (d.services.items = v))}
          newItem={() => ({ title: '', summary: '', deliverables: '', startingRate: '' })}
          title={(x) => x.title}
          addLabel="Add service"
        >
          {(x, p) => (
            <>
              <TextField label="Name" value={x.title} onChange={(v) => p({ title: v })} />
              <AreaField label="Description" rows={3} value={x.summary} onChange={(v) => p({ summary: v })} />
              <Grid>
                <TextField label="What the client receives" value={x.deliverables} onChange={(v) => p({ deliverables: v })} />
                <TextField label="Price / starting rate" value={x.startingRate} onChange={(v) => p({ startingRate: v })} />
              </Grid>
            </>
          )}
        </ObjectList>
      </Card>

      <Card title="Process">
        <Grid>
          <TextField label="Small label" value={s.processEyebrow} onChange={(v) => set((d) => void (d.services.processEyebrow = v))} />
          <TextField label="Heading" value={s.processHeading} onChange={(v) => set((d) => void (d.services.processHeading = v))} />
        </Grid>
        <ObjectList
          label="Steps"
          items={s.steps}
          onChange={(v) => set((d) => void (d.services.steps = v))}
          newItem={() => ({ title: '', detail: '' })}
          title={(x) => x.title}
          addLabel="Add step"
        >
          {(x, p) => (
            <>
              <TextField label="Step name" value={x.title} onChange={(v) => p({ title: v })} />
              <AreaField label="Details" rows={2} value={x.detail} onChange={(v) => p({ detail: v })} />
            </>
          )}
        </ObjectList>
      </Card>

      <Card title="Pricing banner">
        <TextField label="Heading" value={s.bannerHeading} onChange={(v) => set((d) => void (d.services.bannerHeading = v))} />
        <AreaField label="Text" rows={2} value={s.bannerText} onChange={(v) => set((d) => void (d.services.bannerText = v))} />
        <TextField label="Button text" value={s.bannerButton} onChange={(v) => set((d) => void (d.services.bannerButton = v))} />
      </Card>
    </div>
  );
};

export const WorkTab: React.FC<TabProps> = ({ c, set }) => {
  const w = c.work;
  return (
    <div className="space-y-6">
      <Card title="Work page text">
        <TextField label="Small label" value={w.eyebrow} onChange={(v) => set((d) => void (d.work.eyebrow = v))} />
        <TextField label="Heading" value={w.heading} onChange={(v) => set((d) => void (d.work.heading = v))} />
        <Grid>
          <TextField label="Empty category title" value={w.emptyTitle} onChange={(v) => set((d) => void (d.work.emptyTitle = v))} />
          <TextField label="Empty category text" value={w.emptyText} onChange={(v) => set((d) => void (d.work.emptyText = v))} />
        </Grid>
      </Card>
      <Card title="Categories" hint="These are the filter buttons on the Work page and the options when adding an artwork. Renaming one does not change artworks already saved with the old name — open those artworks and pick the new category.">
        <StringList label="Categories" items={w.categories} onChange={(v) => set((d) => void (d.work.categories = v))} addLabel="Add category" />
      </Card>
    </div>
  );
};

export const ContactTab: React.FC<TabProps> = ({ c, set }) => {
  const k = c.contact;
  return (
    <div className="space-y-6">
      <Card title="Contact page text">
        <TextField label="Small label" value={k.eyebrow} onChange={(v) => set((d) => void (d.contact.eyebrow = v))} />
        <TextField label="Heading" value={k.heading} onChange={(v) => set((d) => void (d.contact.heading = v))} />
        <AreaField label="Intro" rows={3} value={k.intro} onChange={(v) => set((d) => void (d.contact.intro = v))} />
        <TextField label="Note under the form" value={k.responseNote} onChange={(v) => set((d) => void (d.contact.responseNote = v))} />
        <Grid>
          <TextField label="Thank-you title" value={k.successTitle} onChange={(v) => set((d) => void (d.contact.successTitle = v))} />
          <AreaField label="Thank-you message" rows={2} value={k.successText} onChange={(v) => set((d) => void (d.contact.successText = v))} />
        </Grid>
        <StringList label="Project types in the form" items={k.projectTypes} onChange={(v) => set((d) => void (d.contact.projectTypes = v))} addLabel="Add project type" />
      </Card>

      <Card title="Contact details & social links" hint="Used on the Contact page, footer and mobile menu. Leave a field empty to hide it.">
        <Grid>
          <TextField label="Email" type="email" value={k.email} onChange={(v) => set((d) => void (d.contact.email = v))} />
          <TextField label="Instagram handle" value={k.instagramHandle} placeholder="@xtra.atelier" onChange={(v) => set((d) => void (d.contact.instagramHandle = v))} />
        </Grid>
        <Grid>
          <TextField label="WhatsApp number" value={k.whatsappNumber} placeholder="2348012345678" hint="Digits with country code, no + or spaces." onChange={(v) => set((d) => void (d.contact.whatsappNumber = v))} />
          <TextField label="WhatsApp link text" value={k.whatsappLabel} onChange={(v) => set((d) => void (d.contact.whatsappLabel = v))} />
        </Grid>
        <ObjectList
          label="Other social links"
          hint="TikTok, Pinterest, Behance, LinkedIn…"
          items={k.socials}
          onChange={(v) => set((d) => void (d.contact.socials = v))}
          newItem={() => ({ label: '', url: '' })}
          title={(x) => x.label}
          addLabel="Add link"
        >
          {(x, p) => (
            <Grid>
              <TextField label="Name" value={x.label} onChange={(v) => p({ label: v })} />
              <TextField label="Link" value={x.url} placeholder="https://" onChange={(v) => p({ url: v })} />
            </Grid>
          )}
        </ObjectList>
      </Card>
    </div>
  );
};

export const SiteTab: React.FC<TabProps> = ({ c, set }) => {
  const s = c.site;
  const pages = [
    ['home', 'Home'],
    ['work', 'Work'],
    ['about', 'About'],
    ['services', 'Services'],
    ['contact', 'Contact'],
  ] as const;
  return (
    <div className="space-y-6">
      <Card title="Brand">
        <TextField label="Brand name" value={s.brandName} onChange={(v) => set((d) => void (d.site.brandName = v))} hint="Shown in the menu, the 3D hero word, the footer and page titles." />
        <Grid>
          <TextField label="Menu button text" value={s.navCtaLabel} onChange={(v) => set((d) => void (d.site.navCtaLabel = v))} />
          <TextField label="Mobile menu footer text" value={s.mobileMenuLeft} onChange={(v) => set((d) => void (d.site.mobileMenuLeft = v))} />
        </Grid>
        <ToggleField label="Show an “Admin” link in the menu and footer" hint="Turn off to hide it from visitors. You can always sign in at /admin." value={s.showAdminLink} onChange={(v) => set((d) => void (d.site.showAdminLink = v))} />
      </Card>

      <Card title="Footer">
        <TextField label="Small label" value={s.footerEyebrow} onChange={(v) => set((d) => void (d.site.footerEyebrow = v))} />
        <AreaField label="Quote" rows={2} value={s.footerQuote} onChange={(v) => set((d) => void (d.site.footerQuote = v))} />
        <Grid>
          <TextField label="Copyright line" value={s.copyright} onChange={(v) => set((d) => void (d.site.copyright = v))} />
          <TextField label="Location line" value={s.footerLocation} onChange={(v) => set((d) => void (d.site.footerLocation = v))} />
        </Grid>
      </Card>

      <Card title="Google & social previews (SEO)" hint="The title appears on the browser tab and in Google results; the description appears under it.">
        {pages.map(([key, name]) => (
          <div key={key} className="border border-ink/12 bg-bone p-4 space-y-4">
            <p className="font-serif text-lg text-ink">{name} page</p>
            <TextField label="Title" value={c.seo[key].title} onChange={(v) => set((d) => void (d.seo[key].title = v))} />
            <AreaField label="Description" rows={2} value={c.seo[key].description} onChange={(v) => set((d) => void (d.seo[key].description = v))} hint={`${c.seo[key].description.length} characters (about 150 is ideal)`} />
          </div>
        ))}
      </Card>
    </div>
  );
};
