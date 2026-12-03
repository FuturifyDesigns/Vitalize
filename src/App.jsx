import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { catalog, logos } from './catalog.js';
import { About, Contact, CustomLabels, Footer, Services, asset } from './Content.jsx';
import { contactEnquiryHref, productEnquiryHref } from './quote.js';
import './styles.css';
import './pages.css';

const pages = {
  home: { label: 'Home', href: './', image: 'hero-fast.webp' },
  offers: { label: 'What we offer', href: './offers.html', image: 'hero-offers.webp', title: 'What we offer.', description: 'Bulk supply, corporate and events, wholesale and retail distribution, hotels and delivery — built around how you need water.', links: [['#services', 'Explore services']] },
  products: { label: 'Products', href: './products.html', image: 'hero-shop-fast.webp', title: 'Find your water.', description: 'Choose bottled water or equipment, enter a quantity and email us for pricing.', links: [['#products', 'Browse products']] },
  about: { label: 'About', href: './about.html', image: 'hero-about-fast.webp', title: 'Bottled in Botswana.', description: 'Get to know the people, process and Gaborone facility behind Vitalize.', links: [['#our-story', 'Explore our story']] },
  branding: { label: 'Custom labels', href: './custom-labels.html', image: 'hero-labels-fast.webp', title: 'Your name. Our water.', description: 'Custom bottled water for companies, weddings, conferences and special events.', links: [[contactEnquiryHref({ subject: 'Custom label enquiry' }), 'Enquire about custom labels']] },
  contact: { label: 'Contact', href: './contact.html', image: 'hero-contact-fast.webp', title: 'Let’s talk water.', description: 'Get in touch with our Gaborone team for pricing, availability and custom orders.', links: [['#contact-form', 'Write to us']] },
};

const filters = [
  ['all', 'All products'], ['water', 'Bottled water'],
  ['dispensers', 'Dispensers & fountains'], ['purifiers', 'Purification'],
];

function Header({ current }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function closeMenu(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return <header className="site-header" onKeyDown={closeMenu}>
    <div className="shell header-inner">
      <a className="brand" href={pages.home.href} aria-label="Vitalize home">
        <img className="brand-vitalize" src={asset('vitalize.png')} alt="Vitalize" width="72" height="82" />
        <img className="brand-splash" src={asset('splash.png')} alt="SplashH₂O" width="118" height="52" />
      </a>
      <button type="button" className="menu-button" ref={menuButton} aria-controls="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>Menu <span aria-hidden="true">☰</span></button>
      <nav id="menu" className={menuOpen ? 'open' : undefined} aria-label="Primary navigation">
        {Object.entries(pages).map(([id, page]) => <a key={id} href={page.href} aria-current={current === id ? 'page' : undefined}>{page.label}</a>)}
      </nav>
      <a className="button primary header-enquiry" href={pages.contact.href + '#contact-form'}>Enquire <span aria-hidden="true">↗</span></a>
    </div>
  </header>;
}

function PageHero({ page, home }) {
  const links = home ? [['./products.html', 'Browse products'], ['./offers.html', 'What we offer']] : page.links;
  return <section className={`hero ${home ? 'hero-home' : 'hero-subpage'}`} aria-labelledby="hero-title">
    <div className="hero-image"><img src={asset(page.image)} alt="" width="1400" height="900" fetchPriority="high" decoding="async" /></div>
    <div className="shell hero-inner">
      {home && <img className="splash-mark hero-step" src={asset('splash.png')} alt="SplashH₂O Still Water" width="165" height="72" decoding="async" />}
      <h1 id="hero-title" className="hero-step">{home ? <>Taste rain<br />in a <em>bottle.</em></> : page.title}</h1>
      <p className="hero-step">{home ? 'Purified still water bottled in Gaborone, in sizes for your day, your home or your whole team.' : page.description}</p>
      <div className="actions hero-step">
        {links.map(([href, label], index) => <a key={href} className={`button ${index === 0 ? 'primary' : 'secondary'}`} href={href}>{label}{index === 0 && <span aria-hidden="true">↗</span>}</a>)}
      </div>
    </div>
  </section>;
}

function ClientMarquee() {
  return <section className="supplied" data-reveal aria-labelledby="supplied-title">
    <div className="shell supplied-head"><h2 id="supplied-title">Brands, organisations and events we’ve supplied</h2></div>
    <div className="marquee"><div className="marquee-track">
      {[false, true].map(duplicate => <ul className="logo-set" key={String(duplicate)} aria-hidden={duplicate ? true : undefined}>
        {logos.map(([slug, name]) => <li key={slug}><img src={asset(`logos/${slug}.png`)} alt={duplicate ? '' : name} width="126" height="46" decoding="async" title={duplicate ? undefined : name} /></li>)}
      </ul>)}
    </div></div>
  </section>;
}

function ProductDetail({ product, onClose }) {
  const panel = useRef(null);
  const quantityId = `detail-quantity-${product.id}`;

  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && panel.current) {
      gsap.fromTo(panel.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 });
      gsap.fromTo(panel.current.querySelector('.product-detail-panel'), { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: 'power2.out' });
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  function enquire(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const quantity = form.elements.quantity.valueAsNumber;
    const href = productEnquiryHref(product.name, quantity);
    if (href) window.location.href = href;
    else form.reportValidity();
  }

  return <div className="product-detail" ref={panel} role="dialog" aria-modal="true" aria-labelledby={`detail-title-${product.id}`} onClick={onClose}>
    <div className="product-detail-panel" onClick={event => event.stopPropagation()}>
      <button type="button" className="product-detail-close" onClick={onClose} aria-label="Close product details">Close</button>
      <div className="product-detail-media"><img src={asset(product.image)} alt={product.name} width="640" height="720" /></div>
      <div className="product-detail-copy">
        <p className="product-type">{product.type}</p>
        <h2 id={`detail-title-${product.id}`}>{product.name}</h2>
        <p className="product-detail-lead">{product.description}</p>
        <p className="product-detail-body">{product.details}</p>
        <form className="product-enquiry product-detail-enquiry" onSubmit={enquire} noValidate>
          <label htmlFor={quantityId}>Quantity</label>
          <input id={quantityId} name="quantity" type="number" inputMode="numeric" min="1" max="1000000" step="1" defaultValue="1" required aria-label={`Quantity for ${product.name}`} />
          <button className="button primary" type="submit">Enquire <span aria-hidden="true">↗</span></button>
        </form>
      </div>
    </div>
  </div>;
}

function ProductCard({ product, onOpen }) {
  function enquire(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const quantity = form.elements.quantity.valueAsNumber;
    const href = productEnquiryHref(product.name, quantity);
    if (href) window.location.href = href;
    else {
      form.elements.quantity.setCustomValidity('Enter a whole number between 1 and 1,000,000.');
      form.reportValidity();
      form.elements.quantity.setCustomValidity('');
    }
  }

  return <article className="product">
    <div className="product-media"><img src={asset(product.image)} alt={product.name} width="300" height="360" loading="lazy" decoding="async" /></div>
    <div className="product-body">
      <p className="product-type">{product.type}</p><h3>{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <button type="button" className="details-toggle" onClick={() => onOpen(product)}>View full details</button>
      <form className="product-enquiry" onSubmit={enquire} noValidate>
        <label htmlFor={`quantity-${product.id}`}>Quantity</label>
        <input id={`quantity-${product.id}`} name="quantity" type="number" inputMode="numeric" min="1" max="1000000" step="1" defaultValue="1" required aria-label={`Quantity for ${product.name}`} />
        <button className="button primary" type="submit" aria-label={`Enquire about ${product.name}`}>Enquire <span aria-hidden="true">↗</span></button>
      </form>
    </div>
  </article>;
}

function Shop({ featured = false }) {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const grid = useRef(null);
  const products = featured ? catalog.filter(product => product.category === 'water') : catalog.filter(product => filter === 'all' || product.category === filter);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = grid.current.querySelectorAll('.product');
    const animation = gsap.fromTo(cards, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' });
    return () => animation.revert();
  }, [filter]);

  return <section id="products" className="shell section shop" aria-labelledby="shop-title">
    <div className="shop-heading" data-reveal><div><p className="eyebrow">{featured ? 'SplashH₂O Still Water' : 'Vitalize catalogue'}</p><h2 id="shop-title">{featured ? 'A size for every day.' : 'Products and equipment'}</h2></div><p>Enter a quantity and enquire — we’ll open a prefilled contact form, then a ready-to-send email.</p></div>
    {!featured && <div className="filters" data-reveal role="group" aria-label="Filter products">{filters.map(([key, name]) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{name}</button>)}</div>}
    <div className="products" ref={grid}>{products.map(product => <ProductCard key={product.id} product={product} onOpen={setSelected} />)}</div>
    {featured && <a className="button secondary catalogue-link" data-reveal href={pages.products.href}>View all products <span aria-hidden="true">↗</span></a>}
    {selected && <ProductDetail product={selected} onClose={() => setSelected(null)} />}
  </section>;
}

function Home() {
  return <>
    <ClientMarquee />
    <section className="shell section offers-teaser" data-reveal aria-labelledby="offers-teaser-title">
      <div className="offers-teaser-media"><img src={asset('hero-offers.webp')} alt="" width="720" height="480" loading="lazy" decoding="async" /></div>
      <div className="offers-teaser-copy">
        <p className="eyebrow">What we offer</p>
        <h2 id="offers-teaser-title">Water supply for every kind of demand.</h2>
        <p>Whether you need bulk pallets, office hydration, event tables or retail shelves, our Gaborone team supplies and delivers SplashH₂O at the scale you need.</p>
        <ul className="offers-teaser-tags" aria-label="Service areas">
          {['Bulk supply', 'Corporate', 'Events', 'Wholesale', 'Retail', 'Hotels', 'Delivery'].map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <a className="button primary" href={pages.offers.href}>Explore what we offer <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <Shop featured />
    <CustomLabels />
    <section className="shell section home-story" data-reveal>
      <div>
        <p className="eyebrow">Everyday refreshment</p>
        <h2>Pure water. Pure joy.</h2>
        <p>SplashH₂O is purified still water made for the moments that keep you going — crisp, clean and ready whenever you reach for it.</p>
        <a className="button primary" href={pages.about.href}>Explore our story <span aria-hidden="true">↗</span></a>
      </div>
      <video className="home-story-video" src={asset('splash-moment.mp4')} autoPlay muted loop playsInline poster={asset('factory-3.webp')} aria-label="Woman enjoying SplashH₂O still water" />
    </section>
  </>;
}

export default function App({ current }) {
  const container = useRef(null);

  useEffect(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', context => {
      const root = container.current;
      gsap.from('.site-header', { autoAlpha: 0, y: -16, duration: 0.55, ease: 'power2.out', clearProps: 'all' });
      gsap.from('.hero-step', { autoAlpha: 0, y: 22, duration: 0.72, stagger: 0.1, ease: 'power2.out', delay: 0.08, clearProps: 'all' });
      gsap.fromTo('.hero-image img', { scale: 1.06, autoAlpha: 0.8 }, { scale: 1, autoAlpha: 1, duration: 1.35, ease: 'power2.out' });
      if (!('IntersectionObserver' in window)) return;

      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target;
          context.add(() => {
            if (target.classList.contains('branding-inner')) {
              gsap.from(target.querySelectorAll(':scope > *'), { y: 24, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out', clearProps: 'transform,opacity' });
            } else if (target.classList.contains('contact-inner')) {
              gsap.from(target.children, { y: 26, opacity: 0, duration: 0.65, stagger: 0.14, ease: 'power2.out', clearProps: 'transform,opacity' });
            } else if (target.classList.contains('home-story') || target.classList.contains('offers-teaser')) {
              gsap.from(target.children, { y: 28, opacity: 0, duration: 0.7, stagger: 0.14, ease: 'power2.out', clearProps: 'transform,opacity' });
              const tags = target.querySelectorAll('.offers-teaser-tags li');
              if (tags.length) gsap.from(tags, { y: 12, opacity: 0, duration: 0.4, stagger: 0.04, delay: 0.2, ease: 'power2.out', clearProps: 'transform,opacity' });
            } else if (target.classList.contains('offer-row')) {
              gsap.from(target.children, { y: 24, opacity: 0, duration: 0.65, stagger: 0.12, ease: 'power2.out', clearProps: 'transform,opacity' });
            } else if (target.classList.contains('factory')) {
              gsap.from(target.querySelectorAll('h3, .factory-slideshow'), { y: 22, opacity: 0, duration: 0.65, stagger: 0.1, ease: 'power2.out', clearProps: 'transform,opacity' });
            } else if (target.classList.contains('site-footer')) {
              gsap.from(target.querySelectorAll('.footer-brand, .footer-col, .footer-bar > *'), { y: 16, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' });
            } else {
              gsap.from(target, { y: 22, opacity: 0, duration: 0.65, ease: 'power2.out', clearProps: 'transform,opacity' });
            }
          });
          observer.unobserve(target);
        }
      }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
      root.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
      const footer = root.querySelector('.site-footer');
      if (footer) {
        footer.setAttribute('data-reveal', '');
        observer.observe(footer);
      }
      return () => observer.disconnect();
    }, container);
    return () => motion.revert();
  }, []);

  const body = { home: <Home />, offers: <Services />, products: <Shop />, about: <About />, branding: <CustomLabels />, contact: <Contact /> };
  return <div ref={container}>
    <a className="skip" href="#main">Skip to content</a><Header current={current} />
    <main id="main"><PageHero page={pages[current]} home={current === 'home'} />{body[current]}</main>
    <Footer />
  </div>;
}
