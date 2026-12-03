import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { SUBJECT_OPTIONS, contactEnquiryHref, openContactEmail, readEnquiryParams, validateContactForm } from './quote.js';

export const asset = filename => `${import.meta.env.BASE_URL}assets/${filename}`;

const branches = [
  { id: 'company', title: 'Who we are', details: [['Locally owned', 'Vitalize is operated by Container Water Tek (Pty) Ltd, a majority citizen-owned Botswana company based in Gaborone International Commerce Park.'], ['Made on site', 'We produce our bottles and fill them at our Gaborone facility.']] },
  { id: 'water', title: 'How we purify our water', details: [['Reverse osmosis', 'Water from the municipal supply is held in food-grade tanks, then passed through a reverse osmosis system.'], ['UV and ozone treatment', 'Purified water is stored in tanks equipped with ultraviolet lights and an ozone generator.']] },
  { id: 'quality', title: 'How we bottle and check it', details: [['Temperature-controlled bottling', 'We purify and bottle water in a temperature-controlled facility at 22°C.'], ['Daily checks', 'Our team monitors hygiene daily during production.']] },
  { id: 'splash', title: 'Meet SplashH₂O', details: [['Our bottled still water', 'Choose between 330 ml, 500 ml, 1.5 L and 5 L bottles.'], ['Custom-labelled water', 'We supply custom bottled water for organisations, celebrations and events.']] },
];

const factoryPhotos = [
  [1, 'Blue-capped bottles on the conveyor line'], [2, 'Water bottling machinery'],
  [3, 'Bottles moving through the production line'], [9, 'Conveyor between the bottling stations'],
  [11, 'Vitalize employee operating bottling equipment'], [12, 'Blue treatment tanks inside the factory'],
];

const labelSamples = [
  ['unimoni', 'Unimoni'], ['fiafido', 'Fiafido Travel & Tours'],
  ['thapelo-olopeng', 'Thapelo Olopeng Foundation'], ['aon', 'Aon'],
];

export const services = [
  { id: 'bulk', title: 'Bulk water supply', image: 'service-bulk.webp', description: 'Large-volume SplashH₂O for organisations that need a steady, reliable supply — from pallet loads to ongoing replenishment.' },
  { id: 'corporate', title: 'Corporate supply', image: 'service-corporate.webp', description: 'Bottled water for offices, staff kitchens, boardrooms and client meetings, kept ready where your team works.' },
  { id: 'events', title: 'Events', image: 'service-events.webp', description: 'Hydration for conferences, weddings, launches and gatherings of every size, including custom-labelled options.' },
  { id: 'wholesale', title: 'Wholesale distribution', image: 'service-wholesale.webp', description: 'Partner with us to stock SplashH₂O across your wholesale network with consistent quality and supply.' },
  { id: 'retail', title: 'Retail distribution', image: 'service-retail.webp', description: 'Shelf-ready bottled water for shops, convenience stores and local outlets across Gaborone and beyond.' },
  { id: 'hotel', title: 'Hotel supply', image: 'service-hotel.webp', description: 'Consistent water for guest rooms, conference centres and hotel food & beverage programmes.' },
  { id: 'delivery', title: 'Delivery', image: 'service-delivery.webp', description: 'Scheduled delivery to your door, site or venue in and around Gaborone — ask us about routes and timing.' },
];

const MAP_LAT = -24.6576;
const MAP_LNG = 25.9094;
const MAP_EMBED = `https://www.openstreetmap.org/export/embed.html?bbox=${MAP_LNG - 0.012}%2C${MAP_LAT - 0.008}%2C${MAP_LNG + 0.012}%2C${MAP_LAT + 0.008}&layer=mapnik&marker=${MAP_LAT}%2C${MAP_LNG}`;
const MAP_DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${MAP_LAT},${MAP_LNG}`;

const footerLinks = [
  ['Home', './'], ['What we offer', './offers.html'], ['Products', './products.html'],
  ['About', './about.html'], ['Custom labels', './custom-labels.html'], ['Contact', './contact.html'],
];

export function Services() {
  return <section id="services" className="shell section services-page" aria-labelledby="services-title">
    <div className="services-heading" data-reveal>
      <div><p className="eyebrow">What we offer</p><h2 id="services-title">Supply that fits your scale.</h2></div>
      <p>From one-off events to ongoing distribution, we supply and deliver SplashH₂O across Gaborone and beyond.</p>
    </div>
    <div className="offer-list">
      {services.map(service => (
        <article key={service.id} className="offer-row" data-reveal>
          <div className="offer-media"><img src={asset(service.image)} alt="" width="720" height="480" loading="lazy" decoding="async" /></div>
          <div className="offer-copy">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a className="button primary" href={contactEnquiryHref({ subject: service.title })}>Enquire <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      ))}
    </div>
    <div className="services-cta-wrap" data-reveal>
      <a className="button primary services-cta" href="./contact.html#contact-form">Talk to us about supply <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}

export function CustomLabels() {
  return <section id="branding" className="shell section branding" aria-labelledby="branding-title">
    <div className="branding-inner" data-reveal style={{ backgroundImage: `linear-gradient(105deg, rgba(11,41,72,.92) 0%, rgba(13,62,94,.78) 42%, rgba(11,41,72,.35) 68%, rgba(11,41,72,.15) 100%), url(${asset('branding-bg.webp')})` }}>
      <div><p className="eyebrow">Custom bottled water</p><h2 id="branding-title">Make it yours.</h2><p>Put your own label on bottled water for your company, wedding, conference or special event. Tell us your preferred bottle size, quantity and event date.</p><a className="button light" href={contactEnquiryHref({ subject: 'Custom label enquiry' })}>Enquire about custom labels <span aria-hidden="true">↗</span></a></div>
      <div className="samples" aria-label="Examples of custom labels supplied by Vitalize">
        {labelSamples.map(([slug, name]) => <img key={slug} loading="lazy" decoding="async" src={asset(`logos/${slug}.png`)} alt={name} />)}
      </div>
    </div>
  </section>;
}

function AboutBranch({ branch }) {
  function reveal(event) {
    const details = event.currentTarget;
    if (!details.open || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = details.querySelectorAll('.tree-leaf');
    gsap.killTweensOf(items);
    gsap.fromTo(items, { opacity: 0, x: -12 }, { opacity: 1, x: 0, stagger: 0.075, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity' });
  }

  return <li className="tree-branch" data-reveal>
    <details onToggle={reveal}>
      <summary>{branch.title}<span className="tree-toggle" aria-hidden="true" /></summary>
      <ul className="tree-leaves">{branch.details.map(([name, description]) => <li className="tree-leaf" key={name}><h3>{name}</h3><p>{description}</p></li>)}</ul>
    </details>
  </li>;
}

function FactorySlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % factoryPhotos.length), 3400);
    return () => window.clearInterval(timer);
  }, []);

  return <div className="factory" data-reveal>
    <h3>Inside our Gaborone factory</h3>
    <div className="factory-slideshow" aria-live="polite">
      {factoryPhotos.map(([id, description], slide) => (
        <img key={id} src={asset(`factory-${id}.webp`)} alt={description} width="900" height="560" loading={slide === 0 ? 'eager' : 'lazy'} className={slide === index ? 'is-active' : undefined} />
      ))}
    </div>
  </div>;
}

export function About() {
  return <section id="our-story" className="shell section story" aria-labelledby="about-title">
    <div className="story-content">
      <div className="story-heading" data-reveal><p className="eyebrow">About Vitalize</p><h2 id="about-title">Our story</h2><p>Explore each branch to see how we make SplashH₂O in Gaborone.</p><img src={asset('splash.png')} alt="SplashH₂O Still Water" width="200" height="120" loading="lazy" /></div>
      <div className="story-tree"><p className="tree-root">Vitalize Botswana</p><ul className="tree-branches">{branches.map(branch => <AboutBranch key={branch.id} branch={branch} />)}</ul></div>
    </div>
    <FactorySlideshow />
  </section>;
}

function ContactMap() {
  const host = useRef(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const node = host.current;
    if (!node || !('IntersectionObserver' in window)) {
      setShowMap(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setShowMap(true);
        observer.disconnect();
      }
    }, { rootMargin: '200px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div className="contact-map" ref={host}>
    {showMap ? (
      <iframe title="Map pin for Vitalize at Gaborone International Commerce Park" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    ) : (
      <div className="contact-map-placeholder" aria-hidden="true">Loading map…</div>
    )}
  </div>;
}

export function Contact() {
  const preset = readEnquiryParams();
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  function submitContact(event) {
    event.preventDefault();
    setStatus('');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = validateContactForm(data);
    setErrors(result.errors);
    if (!result.ok) {
      if (result.errors.bot) {
        setStatus('Unable to send right now. Please email info@vitalize.co.bw directly.');
        return;
      }
      setStatus('Please fix the highlighted fields and try again.');
      return;
    }
    openContactEmail(result.values);
    setStatus('Opening your email app with a prefilled message…');
  }

  return <section id="contact" className="contact" aria-labelledby="contact-title">
    <div className="shell section contact-inner" data-reveal data-fade="split">
      <div>
        <p className="eyebrow">Contact Vitalize</p>
        <h2 id="contact-title">Find us in Gaborone.</h2>
        <address><strong>Container Water Tek (Pty) Ltd</strong><br />Plot 68, Unit 8, Gaborone International Commerce Park<br />P.O. Box 550493, Mogoditshane, Botswana</address>
        <a href="mailto:info@vitalize.co.bw">info@vitalize.co.bw</a>
        <div className="phones"><a href="tel:+2673911399">+267 391 1399</a><a href="tel:+2673187879">+267 318 7879</a><a href="tel:+26771317882">+267 71 317 882</a><a href="tel:+26772113614">+267 72 113 614</a></div>
        <ContactMap />
        <a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer">Get directions ↗</a>
      </div>
      <form id="contact-form" onSubmit={submitContact} className="contact-form" noValidate>
        {preset.product && <p className="form-note">Prefilling your enquiry for <strong>{preset.product}</strong>{preset.quantity ? ` × ${preset.quantity}` : ''}.</p>}
        <div className="fields">
          <label className={errors.first ? 'has-error' : undefined}>First name<input name="first" autoComplete="given-name" required minLength="2" maxLength="80" aria-invalid={Boolean(errors.first)} aria-describedby={errors.first ? 'error-first' : undefined} /><span id="error-first" className="field-error">{errors.first}</span></label>
          <label className={errors.last ? 'has-error' : undefined}>Last name<input name="last" autoComplete="family-name" required minLength="2" maxLength="80" aria-invalid={Boolean(errors.last)} aria-describedby={errors.last ? 'error-last' : undefined} /><span id="error-last" className="field-error">{errors.last}</span></label>
        </div>
        <label className={errors.email ? 'has-error' : undefined}>Email<input type="email" name="email" autoComplete="email" required maxLength="150" inputMode="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'error-email' : undefined} /><span id="error-email" className="field-error">{errors.email}</span></label>
        <label className={errors.subject ? 'has-error' : undefined}>Subject
          <select name="subject" defaultValue={preset.subject} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'error-subject' : undefined}>
            {SUBJECT_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
          <span id="error-subject" className="field-error">{errors.subject}</span>
        </label>
        <label className={errors.message ? 'has-error' : undefined}>Message<textarea name="message" required rows="5" minLength="12" maxLength="1500" defaultValue={preset.message} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'error-message' : undefined} /><span id="error-message" className="field-error">{errors.message}</span></label>
        <label className="hp-field" aria-hidden="true">Company<input name="company" tabIndex="-1" autoComplete="off" /></label>
        {status && <p className={`form-status${errors.bot || Object.keys(errors).length ? ' is-error' : ''}`} role="status">{status}</p>}
        <button className="button primary" type="submit">Submit</button>
      </form>
    </div>
  </section>;
}

export function Footer() {
  const year = new Date().getFullYear();
  return <footer className="site-footer">
    <div className="shell footer-grid">
      <div className="footer-brand">
        <a className="footer-logos" href="./" aria-label="Vitalize home">
          <img className="footer-vitalize" src={asset('vitalize.png')} alt="Vitalize" width="78" height="90" loading="lazy" />
          <img className="footer-splash" src={asset('splash.png')} alt="SplashH₂O" width="130" height="56" loading="lazy" />
        </a>
        <p>Purified still water bottled in Gaborone by Container Water Tek (Pty) Ltd.</p>
      </div>
      <div className="footer-col">
        <h2>Quick links</h2>
        <ul>{footerLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
      </div>
      <div className="footer-col">
        <h2>Contact</h2>
        <ul>
          <li><a href="mailto:info@vitalize.co.bw">info@vitalize.co.bw</a></li>
          <li><a href="tel:+2673911399">+267 391 1399</a></li>
          <li><a href="tel:+2673187879">+267 318 7879</a></li>
          <li><a href="tel:+26771317882">+267 71 317 882</a></li>
          <li>Plot 68, Unit 8, Gaborone International Commerce Park</li>
        </ul>
      </div>
    </div>
    <div className="footer-bar">
      <p>© {year} Vitalize · Container Water Tek (Pty) Ltd</p>
      <a className="footer-credit" href="https://futurifydesigns.com" target="_blank" rel="noopener noreferrer">Built by Futurify Designs</a>
    </div>
  </footer>;
}
