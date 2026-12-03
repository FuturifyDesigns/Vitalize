import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { emailDraft } from './quote.js';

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

const services = [
  ['Bulk water supply', 'Large-volume SplashH₂O for organisations that need a steady, reliable supply.'],
  ['Corporate supply', 'Bottled water for offices, staff kitchens, boardrooms and client meetings.'],
  ['Events', 'Hydration for conferences, weddings, launches and gatherings of every size.'],
  ['Wholesale distribution', 'Partner with us to stock SplashH₂O across your wholesale network.'],
  ['Retail distribution', 'Shelf-ready bottled water for shops, convenience stores and local outlets.'],
  ['Hotel supply', 'Consistent water for guest rooms, conference centres and hotel food & beverage.'],
  ['Delivery', 'Scheduled delivery to your door, site or venue in and around Gaborone.'],
];

export function Services() {
  return <section id="services" className="shell section services" aria-labelledby="services-title" data-reveal>
    <div className="services-heading">
      <div><p className="eyebrow">What we offer</p><h2 id="services-title">Supply that fits your scale.</h2></div>
      <p>From one-off events to ongoing distribution, we supply and deliver SplashH₂O across Gaborone and beyond.</p>
    </div>
    <ul className="services-grid">
      {services.map(([title, description]) => <li key={title} className="service-item"><h3>{title}</h3><p>{description}</p></li>)}
    </ul>
    <a className="button primary services-cta" href="./contact.html#contact-form">Talk to us about supply <span aria-hidden="true">↗</span></a>
  </section>;
}

export function CustomLabels() {
  return <section id="branding" className="shell section branding" aria-labelledby="branding-title">
    <div className="branding-inner" data-reveal>
      <div><p className="eyebrow">Custom bottled water</p><h2 id="branding-title">Make it yours.</h2><p>Put your own label on bottled water for your company, wedding, conference or special event. Tell us your preferred bottle size, quantity and event date.</p><a className="button light" href="./contact.html?subject=custom#contact-form">Enquire about custom labels <span aria-hidden="true">↗</span></a></div>
      <div className="samples" aria-label="Examples of custom labels supplied by Vitalize">
        {labelSamples.map(([slug, name]) => <img key={slug} loading="lazy" src={asset(`logos/${slug}.png`)} alt={name} />)}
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
        <img key={id} src={asset(`factory-${id}.webp`)} alt={description} width="1200" height="675" loading={slide === 0 ? 'eager' : 'lazy'} className={slide === index ? 'is-active' : undefined} />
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

export function Contact() {
  const subject = new URLSearchParams(window.location.search).get('subject') === 'custom' ? 'Custom label enquiry' : 'General enquiry';

  function submitContact(event) {
    event.preventDefault();
    const { first, last, email, subject: topic, message } = Object.fromEntries(new FormData(event.currentTarget));
    emailDraft(topic, `Hello Vitalize,\n\n${message.trim()}\n\n${first.trim()} ${last.trim()}\n${email.trim()}`);
  }

  return <section id="contact" className="contact" aria-labelledby="contact-title">
    <div className="shell section contact-inner" data-reveal data-fade="split">
      <div>
        <p className="eyebrow">Contact Vitalize</p>
        <h2 id="contact-title">Find us in Gaborone.</h2>
        <address><strong>Container Water Tek (Pty) Ltd</strong><br />Plot 68, Unit 8, Gaborone International Commerce Park<br />P.O. Box 550493, Mogoditshane, Botswana</address>
        <a href="mailto:info@vitalize.co.bw">info@vitalize.co.bw</a>
        <div className="phones"><a href="tel:+2673911399">+267 391 1399</a><a href="tel:+2673187879">+267 318 7879</a><a href="tel:+26771317882">+267 71 317 882</a><a href="tel:+26772113614">+267 72 113 614</a></div>
        <div className="contact-map">
          <iframe title="Map pin for Vitalize at Gaborone International Commerce Park" src="https://maps.google.com/maps?q=Gaborone+International+Commerce+Park+Plot+68+Unit+8&z=15&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
        <a href="https://www.google.com/maps/search/?api=1&amp;query=Gaborone+International+Commerce+Park+Plot+68+Unit+8" target="_blank" rel="noopener noreferrer">Get directions ↗</a>
      </div>
      <form id="contact-form" onSubmit={submitContact} className="contact-form">
        <div className="fields"><label>First name<input name="first" autoComplete="given-name" required maxLength="80" /></label><label>Last name<input name="last" autoComplete="family-name" required maxLength="80" /></label></div>
        <label>Email<input type="email" name="email" autoComplete="email" required maxLength="150" /></label>
        <label>Subject<select name="subject" defaultValue={subject}><option>General enquiry</option><option>Custom label enquiry</option><option>Bulk water enquiry</option><option>Equipment enquiry</option></select></label>
        <label>Message<textarea name="message" required rows="4" maxLength="1500" /></label>
        <button className="button primary" type="submit">Submit</button>
      </form>
    </div>
  </section>;
}

export function Footer() {
  return <footer><div className="footer-inner"><p>© {new Date().getFullYear()} Vitalize · Container Water Tek (Pty) Ltd</p><a className="footer-credit" href="https://futurifydesigns.com" target="_blank" rel="noopener noreferrer">Built by Futurify Designs</a></div></footer>;
}
