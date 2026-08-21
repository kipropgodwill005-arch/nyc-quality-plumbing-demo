import { EstimateForm, WebsiteRating } from "./conversion-tools";

const phoneDisplay = "+1 332-222-0135";
const phoneHref = "tel:+13322220135";

const services = [
  {
    number: "01",
    title: "Leak detection",
    copy: "Pinpoint hidden leaks, ceiling drips, and loose connections before they become larger repairs.",
    cta: "Get a leak check",
  },
  {
    number: "02",
    title: "Drain clearing",
    copy: "Clear stubborn kitchen, bathroom, and main-line blockages and confirm that flow is restored.",
    cta: "Book a drain clearing",
  },
  {
    number: "03",
    title: "Pipe repair",
    copy: "Practical repair and replacement options for worn, leaking, or damaged plumbing lines.",
    cta: "Request a pipe inspection",
  },
  {
    number: "04",
    title: "Water heaters",
    copy: "Troubleshooting, repair, and replacement support for dependable hot water at home or work.",
    cta: "Ask about water heaters",
  },
  {
    number: "05",
    title: "Fixture service",
    copy: "Careful repair and installation for sinks, faucets, toilets, and everyday plumbing fixtures.",
    cta: "Schedule fixture service",
  },
  {
    number: "06",
    title: "Emergency plumbing",
    copy: "A direct line for urgent plumbing problems, available 24 hours a day, seven days a week.",
    cta: "Call for emergency help",
  },
];

const reviews = [
  {
    quote:
      "The plumber found a loose pipe connection and secured it. The leak stopped immediately. Very professional service.",
    name: "Khaled Rahman",
    context: "Ceiling leak repair",
  },
  {
    quote:
      "They removed a stubborn clog deep in the line and tested everything carefully. The issue hasn’t returned.",
    name: "Austin Griffin",
    context: "Kitchen drain service",
  },
  {
    quote:
      "They repaired the pipe and checked for further damage. No more stains or dripping. Very professional work.",
    name: "Benjamin Perry",
    context: "Pipe leak repair",
  },
];

function CallLink({ className = "" }: { className?: string }) {
  return (
    <a className={className} href={phoneHref} aria-label={`Call NYC Quality Plumbing at ${phoneDisplay}`}>
      <span>Call {phoneDisplay}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="NYC Quality Plumbing home">
          <span className="brand-mark">NQ</span>
          <span className="brand-name">
            NYC Quality
            <strong>Plumbing</strong>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>

        <CallLink className="header-call" />
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> New York, NY · Open 24 hours</p>
          <h1>Plumbing handled with <em>quiet precision.</em></h1>
          <p className="hero-lede">
            Straight answers, careful workmanship, and reliable help for plumbing problems in New York homes and businesses.
          </p>
          <div className="hero-actions">
            <CallLink className="primary-button" />
            <a className="secondary-button" href="#estimate">Request a Free Estimate <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="#services">Explore services <span aria-hidden="true">↓</span></a>
          </div>
          <div className="trust-badge" aria-label="Licensing and insurance verification notice">
            <span className="trust-icon" aria-hidden="true">✓</span>
            <span><strong>Licensing &amp; insurance</strong><small>License number to be verified with the business</small></span>
          </div>
          <div className="hero-proof" aria-label="Business highlights">
            <div><strong>4.7</strong><span>Google rating</span></div>
            <div><strong>30</strong><span>customer reviews</span></div>
            <div><strong>24/7</strong><span>phone availability</span></div>
          </div>
        </div>

        <div className="hero-panel" aria-label="Service request information">
          <div className="pipe-corner pipe-corner-one" aria-hidden="true" />
          <div className="pipe-corner pipe-corner-two" aria-hidden="true" />
          <p className="panel-label">Need a plumber?</p>
          <h2>Start with the problem—not the sales pitch.</h2>
          <p>Call and describe what you’re seeing. The team can help clarify the next practical step.</p>
          <ul>
            <li><span>01</span> Explain the issue</li>
            <li><span>02</span> Review your options</li>
            <li><span>03</span> Schedule the visit</li>
          </ul>
          <CallLink className="panel-call" />
        </div>
      </section>

      <section className="marquee" aria-label="Services overview">
        <div>
          <span>Emergency plumbing</span><i>•</i><span>Leak detection</span><i>•</i><span>Drain clearing</span><i>•</i><span>Pipe repair</span><i>•</i><span>Water heaters</span>
        </div>
      </section>

      <section className="estimate-section" id="estimate">
        <div className="estimate-heading">
          <p className="eyebrow dark"><span /> Low-commitment first step</p>
          <h2>Request a Free Estimate.</h2>
          <p>Share a few details about the issue. Your message will be prepared for the plumbing team, with no phone call required.</p>
        </div>
        <EstimateForm />
      </section>

      <section className="section services" id="services">
        <div className="section-heading">
          <p className="eyebrow dark"><span /> What we handle</p>
          <h2>One call. A clearer path forward.</h2>
          <p>From an irritating drip to an urgent backup, get practical help built around the problem in front of you.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <a href={phoneHref} aria-label={`${service.cta}: ${service.title}`}>{service.cta} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section">
        <div className="process-intro">
          <p className="eyebrow"><span /> The approach</p>
          <h2>Measured diagnostics. Tidy repairs. Lasting results.</h2>
          <div className="process-visual" aria-label="Listen, diagnose, and resolve process">
            <div className="process-node"><span className="process-icon" aria-hidden="true">?</span><small>Listen</small></div>
            <i aria-hidden="true" />
            <div className="process-node"><span className="process-icon" aria-hidden="true">⌕</span><small>Diagnose</small></div>
            <i aria-hidden="true" />
            <div className="process-node"><span className="process-icon" aria-hidden="true">✓</span><small>Resolve</small></div>
          </div>
        </div>
        <div className="process-steps">
          <article>
            <span>Step 01</span>
            <h3>Listen first</h3>
            <p>Start with what happened, when it started, and what you’ve already noticed.</p>
          </article>
          <article>
            <span>Step 02</span>
            <h3>Find the cause</h3>
            <p>Inspect the problem carefully and explain the repair options before work begins.</p>
          </article>
          <article>
            <span>Step 03</span>
            <h3>Fix it cleanly</h3>
            <p>Complete the agreed repair, test the result, and leave the workspace in order.</p>
          </article>
        </div>
      </section>

      <section className="section reviews" id="reviews">
        <div className="review-heading">
          <p className="eyebrow dark"><span /> Customer notes</p>
          <h2>Work people are happy to recommend.</h2>
          <div className="rating-lockup"><strong>4.7</strong><span>★★★★★<small>Based on 30 Google reviews</small></span></div>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <figure key={review.name}>
              <div className="quote-mark" aria-hidden="true">“</div>
              <blockquote>{review.quote}</blockquote>
              <figcaption>
                <strong>{review.name}</strong>
                <span>{review.context}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-map" aria-hidden="true">
          <div className="map-grid" />
          <div className="map-street street-one" />
          <div className="map-street street-two" />
          <div className="map-pin"><span>NQ</span></div>
          <span className="area-label area-chelsea">Chelsea</span>
          <span className="area-label area-nomad">NoMad</span>
          <span className="area-label area-murray">Murray Hill</span>
          <span className="area-label area-flatiron">Flatiron</span>
          <p>Midtown Manhattan</p>
        </div>
        <div className="contact-copy">
          <p className="eyebrow"><span /> Contact</p>
          <h2>Tell us what’s going on.</h2>
          <p>For service questions or urgent plumbing help, call the team directly. The phone line is available 24 hours a day.</p>
          <div className="service-area-line">
            <span>Service area</span>
            Midtown · Chelsea · NoMad · Murray Hill · Flatiron
            <small>Call to confirm availability at your address.</small>
          </div>
          <CallLink className="contact-phone" />
          <address>
            <span>Visit</span>
            885 6th Ave<br />
            New York, NY 10001
          </address>
          <a className="directions-link" href="https://www.google.com/maps/search/?api=1&query=NYC+Quality+Plumbing+885+6th+Ave+New+York+NY+10001" target="_blank" rel="noreferrer">
            Get directions <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">NQ</span>
          <span className="brand-name">NYC Quality<strong>Plumbing</strong></span>
        </a>
        <p>Plumbing services in New York, NY · Open 24 hours</p>
        <p>© 2026 NYC Quality Plumbing</p>
        <WebsiteRating />
      </footer>

      <CallLink className="mobile-call" />
    </main>
  );
}
