"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  CirclePause,
  CirclePlay,
  Clock3,
  Camera,
  Flag,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Users,
  UsersRound,
  X,
} from "lucide-react";
import { business, localBusinessJsonLd } from "./business";

const promotions = [
  { eyebrow: "Your home course", title: "BOOK A BAY — $25/HR", href: business.bookingUrl },
  { eyebrow: "More access", title: "MEMBERS PLAY 24/7", href: "#memberships" },
  { eyebrow: "Make it a night", title: "HOST YOUR NEXT EVENT", href: "#events" },
  { eyebrow: "Meet your match", title: "JOIN AN INDOOR LEAGUE", href: "#events" },
];

const experiences = {
  play: {
    label: "Play",
    kicker: "The round is always on",
    title: "FAMOUS VIRTUAL FAIRWAYS. ZERO RAIN DELAYS.",
    body: "Bring your group, choose a virtual course, and turn an ordinary night into a full round—without leaving Easley.",
    image: "/simulator-bays.webp",
    secondary: ["/lounge.jpg", "/simulator-screen.webp"],
    accent: "green",
    cta: "Book a round",
  },
  practice: {
    label: "Practice",
    kicker: "Reps with a purpose",
    title: "SEE THE SHOT. SHARPEN THE SWING.",
    body: "Work on accuracy, ball flight, and consistency in a focused bay that lets you keep swinging long after sunset.",
    image: "/simulator-screen.webp",
    secondary: ["/simulator-bays.webp", "/lounge.jpg"],
    accent: "blue",
    cta: "Reserve practice time",
  },
  compete: {
    label: "Compete",
    kicker: "Bring the friendly pressure",
    title: "LEAGUES, MATCHES, AND BRAGGING RIGHTS.",
    body: "Build your foursome, meet local golfers, or bring the team for a little indoor competition and a lot of camaraderie.",
    image: "/lounge.jpg",
    secondary: ["/simulator-bays.webp", "/simulator-screen.webp"],
    accent: "brass",
    cta: "Plan a group round",
  },
} as const;

type ExperienceKey = keyof typeof experiences;
function BookingButton({ label = "BOOK A BAY — $25/HR", className = "" }) {
  return (
    <a
      className={`pill pill-primary ${className}`}
      href={business.bookingUrl}
      target="_blank"
      rel="noreferrer"
    >
      {label}
      <ArrowRight aria-hidden="true" size={17} />
    </a>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const links = [
    ["Play", "#experience"],
    ["Memberships", "#memberships"],
    ["Leagues", "#events"],
    ["Events", "#events"],
    ["About", "#about"],
    ["FAQ", "#faq"],
  ];

  return (
    <>
      <header className="masthead">
        <a className="wordmark" href="#top" aria-label="Easley Golf Lounge home">
          <span className="wordmark-mark" aria-hidden="true"><Flag size={21} /></span>
          <span>EASLEY GOLF LOUNGE</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="socials desktop-socials" aria-label="Social links">
            <a href={business.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Camera size={18} /></a>
            <a href={business.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><UsersRound size={18} /></a>
          </div>
          <BookingButton label="BOOK A BAY" className="header-book" />
          <button
            type="button"
            className="menu-button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMobileOpen(false)}>{label}<ArrowRight size={18} /></a>
          ))}
          <div className="mobile-social-row">
            <a href={business.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={business.socials.facebook} target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </nav>
      )}
    </>
  );
}

function AnnouncementTicker() {
  const line = "$25 PER BAY • UP TO 4 PLAYERS • OPEN DAILY 10 AM–MIDNIGHT • CLUBS AVAILABLE • BOOK ONLINE • EASLEY, SOUTH CAROLINA •";
  return (
    <div className="announcement" aria-label="Pricing and hours announcement">
      <div className="ticker-track">
        <span>{line}</span><span aria-hidden="true">{line}</span>
      </div>
    </div>
  );
}

function SecondaryNav() {
  const [active, setActive] = useState("book");
  const items = useMemo(() => [
    ["Book", "book"],
    ["Experience", "experience"],
    ["Pricing", "pricing"],
    ["Memberships", "memberships"],
    ["Events", "events"],
    ["Visit", "visit"],
  ], []);

  useEffect(() => {
    const nodes = items.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60%", threshold: [0.05, 0.3] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="secondary-nav" aria-label="On this page">
      {items.map(([label, id]) => (
        <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>{label}</a>
      ))}
    </nav>
  );
}

function PromotionCarousel() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = setInterval(() => setIndex((value) => (value + 1) % promotions.length), 5500);
    return () => clearInterval(timer);
  }, [paused, reduceMotion]);

  const move = (amount: number) => setIndex((value) => (value + amount + promotions.length) % promotions.length);

  return (
    <section
      className="promotion-panel"
      aria-roledescription="carousel"
      aria-label="Featured offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div className="promotion-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous promotion"><ArrowLeft size={20} /></button>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play promotions" : "Pause promotions"}>
          {paused ? <CirclePlay size={20} /> : <CirclePause size={20} />}
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next promotion"><ArrowRight size={20} /></button>
      </div>
      <div className="promotion-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={promotions[index].title}
            initial={reduceMotion ? false : { y: 26, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? {} : { y: -26, opacity: 0 }}
            transition={{ duration: 0.32 }}
          >
            <span>{promotions[index].eyebrow}</span>
            <a href={promotions[index].href} target={promotions[index].href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {promotions[index].title}<ArrowRight aria-hidden="true" />
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="promotion-dots" role="tablist" aria-label="Promotion slides">
        {promotions.map((promotion, dotIndex) => (
          <button
            type="button"
            key={promotion.title}
            className={dotIndex === index ? "active" : ""}
            onClick={() => setIndex(dotIndex)}
            aria-label={`Show promotion ${dotIndex + 1}`}
            aria-selected={dotIndex === index}
            role="tab"
          ><span /></button>
        ))}
      </div>
    </section>
  );
}

function Marquee({ children, reverse = false, dark = false }: { children: string; reverse?: boolean; dark?: boolean }) {
  return (
    <div className={`mega-marquee ${reverse ? "reverse" : ""} ${dark ? "dark" : ""}`} aria-label={children}>
      <div><span>{children}</span><span aria-hidden="true">{children}</span></div>
    </div>
  );
}

function ExperienceSection() {
  const [active, setActive] = useState<ExperienceKey>("play");
  const reduceMotion = useReducedMotion();
  const data = experiences[active];

  return (
    <section id="experience" className={`experience-section accent-${data.accent}`}>
      <div className="section-heading light-heading">
        <span>01 / CHOOSE YOUR MODE</span>
        <h2>ONE LOUNGE.<br />THREE WAYS TO PLAY.</h2>
      </div>
      <div className="experience-tabs" role="tablist" aria-label="Experience modes">
        {(Object.keys(experiences) as ExperienceKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={active === key}
            onClick={() => setActive(key)}
          >
            <span>0{(Object.keys(experiences) as ExperienceKey[]).indexOf(key) + 1}</span>
            {experiences[key].label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="experience-layout"
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? {} : { opacity: 0, x: -24 }}
          transition={{ duration: 0.35 }}
        >
          <div className="experience-images">
            <img src={data.image} alt={`${data.label} inside Easley Golf Lounge`} loading="lazy" />
            <img src={data.secondary[0]} alt="Easley Golf Lounge simulator bay" loading="lazy" />
            <img src={data.secondary[1]} alt="Easley Golf Lounge interior" loading="lazy" />
            <div className="data-card" aria-label="Decorative shot data">
              <span>SHOT PATH</span><strong>ON LINE</strong>
              <i /><i /><i />
            </div>
          </div>
          <div className="experience-copy">
            <span>{data.kicker}</span>
            <h3>{data.title}</h3>
            <p>{data.body}</p>
            <BookingButton label={data.cta.toUpperCase()} />
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function EventForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Event inquiry: ${String(form.get("eventType") || "Group event")}`;
    const lines = [
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Phone: ${form.get("phone")}`,
      `Event type: ${form.get("eventType")}`,
      `Guests: ${form.get("guests")}`,
      `Preferred date: ${form.get("date")}`,
      `Preferred time: ${form.get("time")}`,
      "",
      String(form.get("message") || ""),
    ];
    window.location.href = `mailto:${business.eventInquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <div className="field"><label htmlFor="event-name">Name</label><input id="event-name" name="name" required autoComplete="name" /></div>
      <div className="field"><label htmlFor="event-email">Email</label><input id="event-email" name="email" type="email" required autoComplete="email" /></div>
      <div className="field"><label htmlFor="event-phone">Phone</label><input id="event-phone" name="phone" type="tel" required autoComplete="tel" /></div>
      <div className="field"><label htmlFor="event-type">Event type</label><select id="event-type" name="eventType" required defaultValue=""><option value="" disabled>Select one</option><option>Birthday party</option><option>Corporate outing</option><option>Golf tournament</option><option>Group gathering</option><option>Indoor league</option></select></div>
      <div className="field"><label htmlFor="event-guests">Number of guests</label><input id="event-guests" name="guests" type="number" min="2" max="100" required /></div>
      <div className="field"><label htmlFor="event-date">Preferred date</label><input id="event-date" name="date" type="date" required /></div>
      <div className="field"><label htmlFor="event-time">Preferred time</label><input id="event-time" name="time" type="time" required /></div>
      <div className="field field-wide"><label htmlFor="event-message">Message</label><textarea id="event-message" name="message" rows={4} placeholder="Tell us what you’re planning." /></div>
      <p className="form-note">Submitting opens your email app with the inquiry details—nothing is sent until you press send.</p>
      <button type="submit" className="pill pill-primary">START THE CONVERSATION <Mail size={17} /></button>
    </form>
  );
}

function BenefitsCarousel() {
  const benefits = [
    ["01", "Play All Year", "Golf regardless of the Upstate weather.", "/simulator-bays.webp"],
    ["02", "All Skill Levels", "Beginners and experienced golfers are welcome.", "/simulator-screen.webp"],
    ["03", "Bring Your Crew", "Up to four players can share every bay.", "/lounge.jpg"],
    ["04", "Local and Personal", "Military-family-owned and rooted in Easley.", "/owners-family.webp"],
  ];
  const [index, setIndex] = useState(0);
  const move = (amount: number) => setIndex((value) => (value + amount + benefits.length) % benefits.length);
  return (
    <section className="benefits-section" aria-roledescription="carousel" aria-label="Why Easley Golf Lounge">
      <div className="benefit-topline">
        <span>WHY EASLEY GOLF LOUNGE</span>
        <div><button type="button" onClick={() => move(-1)} aria-label="Previous benefit"><ArrowLeft /></button><button type="button" onClick={() => move(1)} aria-label="Next benefit"><ArrowRight /></button></div>
      </div>
      <AnimatePresence mode="wait">
        <motion.article key={benefits[index][1]} initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -35 }}>
          <img src={benefits[index][3]} alt="" loading="lazy" />
          <div><span>{benefits[index][0]} / 04</span><h2>{benefits[index][1]}</h2><p>{benefits[index][2]}</p></div>
        </motion.article>
      </AnimatePresence>
    </section>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <div id="top" className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      <a className="skip-link" href="#main">Skip to content</a>
      <AnnouncementTicker />
      <Header />

      <main id="main">
        <section id="book" className="hero">
          <div className="hero-photo">
            <img src="/hero-simulator.jpeg" alt="A golfer finishing a swing inside an indoor golf simulator" />
          </div>
          <div className="hero-grain" />
          <div className="hero-copy">
            <span className="eyebrow"><i /> INDOOR GOLF · EASLEY, SOUTH CAROLINA</span>
            <h1><span>EASLEY’S</span><span>HOME</span><span>COURSE.</span></h1>
            <div className="hero-word-row">
              <span>PLAY.</span><span>PRACTICE.</span><span>COMPETE.</span>
            </div>
            <p>World-class virtual golf, precision practice, leagues, and unforgettable group events—rain or shine, day or night.</p>
            <div className="hero-actions"><BookingButton /><a className="pill pill-outline" href="#memberships">EXPLORE MEMBERSHIPS</a></div>
          </div>
        </section>

        <SecondaryNav />

        <section id="pricing" className="featured-offer">
          <div className="background-type" aria-hidden="true">BOOK YOUR BAY. BOOK YOUR BAY.</div>
          <div className="offer-image"><img src="/simulator-bays.webp" alt="Two indoor golf simulator bays at Easley Golf Lounge" /></div>
          <div className="offer-copy">
            <span>THE EVERYDAY OFFER</span>
            <h2>YOUR BAY.<br />YOUR CREW.<br /><em>$25 AN HOUR.</em></h2>
            <ul>
              <li><Users size={18} /> Up to four players</li>
              <li><Check size={18} /> Equipment available</li>
              <li><Sparkles size={18} /> Beginners welcome</li>
              <li><Clock3 size={18} /> Open every day</li>
              <li><Flag size={18} /> Famous virtual courses</li>
            </ul>
            <BookingButton label="RESERVE YOUR TIME" />
          </div>
        </section>

        <Marquee>PLAY • PRACTICE • COMPETE • REPEAT •</Marquee>
        <ExperienceSection />

        <section className="stats-strip" aria-label="Key facts">
          {[["$25", "per bay / hour"], ["4", "players per bay"], ["7", "days a week"], ["24/7", "member access"]].map(([value, label], index) => (
            <motion.div key={label} initial={reduceMotion ? false : { y: 35, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.65 }} transition={{ delay: index * 0.08 }}><strong>{value}</strong><span>{label}</span></motion.div>
          ))}
        </section>

        <PromotionCarousel />

        <Marquee reverse dark>MORE GOLF. MORE ACCESS. MORE REASONS TO PLAY. •</Marquee>
        <section id="memberships" className="memberships-section">
          <div className="section-heading dark-heading"><span>02 / MEMBERSHIPS</span><h2>YOUR GAME.<br />YOUR SCHEDULE.</h2><p>Both current memberships include generous daily simulator time. Par members receive around-the-clock access.</p></div>
          <div className="membership-grid">
            {business.memberships.map((membership, index) => (
              <article key={membership.name} className={index === 0 ? "featured" : ""}>
                {index === 0 && <span className="membership-tag">MOST ACCESS</span>}
                <span>0{index + 1}</span>
                <h3>{membership.name}</h3>
                <p>{membership.audience}</p>
                <div className="membership-price"><strong>${membership.price}</strong><span>/ month</span></div>
                <ul>{membership.features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}</ul>
                <a className={index === 0 ? "pill pill-primary" : "pill pill-dark"} href="https://www.easleygolflounge.com/memberships" target="_blank" rel="noreferrer">VIEW MEMBERSHIP <ArrowRight size={17} /></a>
              </article>
            ))}
          </div>
        </section>

        <Marquee>RAIN OR SHINE • DAY OR NIGHT • YOUR GAME NEVER STOPS •</Marquee>
        <section id="events" className="events-section">
          <div className="events-collage">
            <img src="/lounge.jpg" alt="The lounge seating and practice area at Easley Golf Lounge" loading="lazy" />
            <img src="/simulator-bays.webp" alt="Indoor golf simulator bays lit for evening play" loading="lazy" />
            <div className="event-words"><span>BIRTHDAYS.</span><span>TEAM NIGHTS.</span><span>TOURNAMENTS.</span><span>LEAGUES.</span></div>
          </div>
          <div className="events-copy">
            <span>03 / EVENTS & LEAGUES</span>
            <h2>BRING YOUR CREW.<br />WE’LL BRING THE COURSE.</h2>
            <p>Birthday parties, corporate outings, tournaments, group gatherings, and evergreen indoor league play—all built around a bay full of good shots and better company.</p>
            <EventForm />
          </div>
        </section>

        <BenefitsCarousel />

        <section id="about" className="owner-section">
          <div className="owner-photo"><img src="/owners-family.webp" alt="The military family who founded Easley Golf Lounge" loading="lazy" /><span>MILITARY-FAMILY-OWNED</span></div>
          <div className="owner-copy"><span>04 / OUR STORY</span><h2>BUILT FOR GOLF.<br />ROOTED IN EASLEY.</h2><p>Easley Golf Lounge was created by a military family, parents of two, and lifelong golf enthusiasts who wanted to bring the camaraderie, connection, and shared challenge of golf indoors.</p><p>It’s a welcoming home course for families, weekend warriors, league players, and newcomers—open year-round and grounded in the community they call home.</p><a className="text-link" href="mailto:info@easleygolflounge.com">SAY HELLO <ArrowRight size={18} /></a></div>
        </section>

        <section className="how-section">
          <div className="section-heading light-heading"><span>05 / HOW IT WORKS</span><h2>THREE STEPS.<br />THEN SWING.</h2></div>
          <ol>
            <li><strong>01</strong><span>BOOK YOUR BAY</span><i /></li>
            <li><strong>02</strong><span>BRING YOUR CLUBS, OR USE OURS</span><i /></li>
            <li><strong>03</strong><span>PICK A COURSE AND START SWINGING</span></li>
          </ol>
          <BookingButton />
        </section>

        <section id="faq" className="faq-section">
          <div className="section-heading dark-heading"><span>06 / FAQ</span><h2>KNOW BEFORE<br />YOU SWING.</h2></div>
          <div className="faq-list">
            {business.faqs.map((faq, index) => (
              <details key={faq.question}>
                <summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.question}<ChevronDown aria-hidden="true" /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="visit" className="final-cta">
          <span>THE TEE TIME IS YOURS</span>
          <h2>YOUR NEXT ROUND<br />STARTS<br /><em>IN EASLEY.</em></h2>
          <div className="final-actions"><BookingButton label="BOOK YOUR BAY" /><a className="pill pill-outline" href={business.directionsUrl} target="_blank" rel="noreferrer">GET DIRECTIONS <MapPin size={17} /></a></div>
          <div className="contact-grid">
            <a href={business.directionsUrl} target="_blank" rel="noreferrer"><MapPin /><span>{business.address.street}<br />{business.address.city}, {business.address.state} {business.address.postalCode}</span></a>
            <a href={business.phoneHref}><Phone /><span>{business.phone}</span></a>
            <a href={`mailto:${business.email}`}><Mail /><span>{business.email}</span></a>
            <div><Clock3 /><span>{business.hours}</span></div>
          </div>
          <footer><span>© {new Date().getFullYear()} EASLEY GOLF LOUNGE</span><div><a href={business.socials.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={business.socials.facebook} target="_blank" rel="noreferrer">Facebook</a><a href={business.socials.tiktok} target="_blank" rel="noreferrer">TikTok</a></div></footer>
        </section>
      </main>

      <a className="mobile-book" href={business.bookingUrl} target="_blank" rel="noreferrer">BOOK — $25/HR <ArrowRight size={17} /></a>
    </div>
  );
}
