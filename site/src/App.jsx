import { useEffect, useState } from 'react';
import { PhoneFrame } from './frames.jsx';
import {
  MedNuBooking, MedNuFindDoctor, MedNuHealth, MedNuHome, MedNuPharmacy, MedNuRolePicker, RealMobileSite,
} from './mednu.jsx';
import { FigmaRail } from './figma.jsx';
import { FAQ } from './faq.js';
import mednuTop from './assets/real/mednu_top.webp';
import skyfitTop from './assets/real/skyfit_top.webp';
import ngccTop from './assets/real/ngcc_top.webp';
import logoDark from './assets/brand/var-logo-dark.png';
import logoLight from './assets/brand/var-logo-light.png';

// Edit these to personalise the page.
const FULL_NAME = 'Vinayananda Raju';
const EMAIL = 'vinayanandharaju215@gmail.com';
const PHONE = '+91 77992 30357';
// Message a visitor sees pre-typed when they tap the WhatsApp button.
const WA_TEXT = "Hi Vinayananda, I came across your portfolio. Nice to connect with you! I'd like to know more about your work and explore working together.";
const WHATSAPP = `https://wa.me/${PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(WA_TEXT)}`;
const RESUME = 'https://drive.google.com/file/d/1zdX6rs7WmtvaR6e_Aj7HnZh6ReELuw25/view?usp=sharing';
const LINKEDIN = 'https://www.linkedin.com/in/patnala-vinayananda-raju';
const GITHUB = 'https://github.com/Mr-Var';
const MEDNU_PLAY = 'https://play.google.com/store/apps/details?id=com.mednu.mednu';

const MEDNU_SCREENS = [
  ['Website on mobile', RealMobileSite],
  ['Home', MedNuHome],
  ['Find a doctor', MedNuFindDoctor],
  ['Book a slot', MedNuBooking],
  ['Pharmacy cart', MedNuPharmacy],
  ['Health dashboard', MedNuHealth],
  ['Partner onboarding', MedNuRolePicker],
];

const SITES = [
  ['Navya Global Cancer Centre', 'https://ngcc-cancure.com', ngccTop,
    'Hospital website for a cancer centre in Visakhapatnam, with departments, live wait times, health packages and appointments.'],
  ['skyXfit', 'https://skyfit-one.vercel.app', skyfitTop,
    'A calculator for a fitness channel. Enter your stats and get BMI, body fat, daily calories and a macro split.'],
];

// Drop exported frames into src/assets/figma/<folder>/ and they appear under the project.
const FIGMA = [
  ['Meridian', 'CRM', 'meridian',
    'https://www.figma.com/design/tdISwGbz7cOHeUgop5YyjJ/meridian-crm-case-study?node-id=1-490'],
  ['Courtside', 'Sports venue booking app', 'courtside',
    'https://www.figma.com/design/7Vt2iXAaRDNvs4drGZenA0/Courtside-%E2%80%93-Sports-Venue-Booking-App?node-id=0-1'],
  ['Ranga', 'Streaming app', 'ranga',
    'https://www.figma.com/design/ENoE68ZPXz8mwXheSg5HGD/Ranga-%E2%80%93-Streaming-App-Case-Study?node-id=1-1179'],
];

const FORSYS = [
  ['Agentforce sales agent',
    'Reads a lead’s website, spots missing information and writes a call brief before the first conversation. Afterwards it logs the call, drafts the follow-up email and helps create the first quote.'],
  ['Revenue Cloud',
    'Product Configurator with attributes that sync both ways to quote lines, plus pricing procedures and multi-level quote approvals.'],
  ['Service Cloud',
    'SLA tracking per support group and priority, Slack alerts for urgent cases, an agent roster with holiday management, and CSAT surveys on case closure.'],
];

const SKILLS = [
  ['Salesforce', 'Apex, SOQL, Lightning Web Components, Flow, Agentforce, Prompt Builder, Revenue Cloud, Sales Cloud, Service Cloud'],
  ['Apps and web', 'Flutter, Dart, Riverpod, Firebase, JavaScript, Angular, Node.js, Python, MySQL, REST APIs'],
  ['Design', 'Figma, prototyping, design systems, responsive and accessible interfaces'],
];

const CERTS = ['Platform Developer I', 'Revenue Cloud Advanced Specialist', 'Agentforce Specialist'];

const NAV = [['Work', '#work'], ['Experience', '#experience'], ['Contact', '#contact']];

/** Link to another site; opens in a new tab. */
const Out = ({ href, children, className = 'link' }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">
    {children}<span className="sr"> (opens in a new tab)</span>
  </a>
);

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="page">
        <Intro />
        <Work />
        <Experience />
        <Questions />
        <Contact />
      </main>
      <footer className="page footer">
        <span>© {new Date().getFullYear()} {FULL_NAME} Patnala</span>
        <a className="link" href="#top">Back to top</a>
      </footer>
      <a className="wa-fab" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat with me on WhatsApp (opens in a new tab)">
        <WaGlyph />
      </a>
    </>
  );
}

// ── Header ───────────────────────────────────────────────────
// Dark on every new visit; the choice lasts for the browser session.
function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return sessionStorage.getItem('var-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#FFFFFF' : '#141414');
    try { sessionStorage.setItem('var-theme', theme); } catch { /* private mode */ }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))];
}

function Header() {
  const [theme, toggle] = useTheme();
  return (
    <header className="page header" id="top">
      <a href="#top" className="logo" aria-label={`${FULL_NAME}, home`}>
        <img src={logoDark} alt="" className="brand-dark" width="70" height="48" />
        <img src={logoLight} alt="" className="brand-light" width="70" height="48" />
      </a>
      <nav aria-label="Primary">
        {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        <button onClick={toggle} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </nav>
    </header>
  );
}

// ── Intro ────────────────────────────────────────────────────
function Intro() {
  return (
    <section className="intro">
      <h1>{FULL_NAME}</h1>
      <p className="lead">
        I’m a Salesforce developer at Forsys in Hyderabad. I also founded MedNU, a healthcare platform
        I designed in Figma and built in Flutter.
      </p>
      <p className="links">
        <Out href={RESUME}>Resume</Out>
        <Out href={LINKEDIN}>LinkedIn</Out>
        <Out href={GITHUB}>GitHub</Out>
        <a className="link" href={`mailto:${EMAIL}`}>Email</a>
      </p>
    </section>
  );
}

// ── Work ─────────────────────────────────────────────────────
function Work() {
  return (
    <section id="work">
      <h2>Work</h2>
      <MedNu />
      <div className="sites">
        {SITES.map(([name, url, img, text]) => (
          <article key={name}>
            <a className="shot" href={url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              <img src={img} alt="" width="1280" height="800" loading="lazy" />
            </a>
            <h3><Out href={url}>{name}</Out></h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <h3 className="sub">Design files</h3>
      <ul className="rows">
        {FIGMA.map(([name, kind, folder, url]) => (
          <li key={name}>
            <a className="row" href={url} target="_blank" rel="noopener noreferrer">
              <strong>{name}</strong>
              <span>{kind}</span>
              <span className="row-end">Open in Figma<span className="sr"> (opens in a new tab)</span></span>
            </a>
            <FigmaRail folder={folder} name={name} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function MedNu() {
  const [idx, setIdx] = useState(1);
  const Screen = MEDNU_SCREENS[idx][1];
  return (
    <article className="mednu">
      <div className="mednu-stage">
        <a className="shot mednu-site" href="https://mednu.in" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          <img src={mednuTop} alt="" width="1280" height="800" />
        </a>
        <div className="mednu-phone" role="group" aria-label={`MedNU app: ${MEDNU_SCREENS[idx][0]}`}>
          <PhoneFrame width={270}><Screen key={idx} /></PhoneFrame>
        </div>
      </div>
      <div className="screens" role="group" aria-label="Choose an app screen">
        {MEDNU_SCREENS.map(([label], i) => (
          <button key={label} aria-pressed={i === idx} onClick={() => setIdx(i)}>{label}</button>
        ))}
      </div>
      <div className="mednu-text">
        <div>
          <h3>MedNU</h3>
          <p className="links">
            <Out href="https://mednu.in">mednu.in</Out>
            <Out href={MEDNU_PLAY}>Google Play</Out>
          </p>
        </div>
        <div>
          <p>
            Patients book doctors, order medicines and call an ambulance from one app. Doctors, labs and
            other providers work from a second app, with ten roles behind a single sign-up. A web admin panel runs both.
          </p>
          <p>
            It’s built with Flutter, Riverpod and Firebase. Video consultations run on Agora, Razorpay Route splits each
            payment between providers, and the apps work in English, Telugu and Hindi.
          </p>
        </div>
      </div>
    </article>
  );
}

// ── Experience ───────────────────────────────────────────────
function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <div className="split">
        <div>
          <h3>Forsys</h3>
          <p className="meta">Associate Software Engineer<br />June 2025 to now</p>
        </div>
        <dl className="defs">
          {FORSYS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </div>
      <div className="split">
        <h3>Skills</h3>
        <dl className="defs">
          {SKILLS.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </div>
      <div className="split">
        <h3>Salesforce certifications</h3>
        <ul className="plain">{CERTS.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
      <div className="split">
        <h3>Education</h3>
        <p>
          B.Tech in Computer Science and Engineering<br />
          <span className="meta">Rajiv Gandhi University of Knowledge Technologies, 2021 to 2025</span>
        </p>
      </div>
    </section>
  );
}

// ── Questions (text lives in faq.js) ─────────────────────────
function Questions() {
  return (
    <section id="faq">
      <h2>Questions</h2>
      <div className="faq">
        {FAQ.map(([q, answer]) => (
          <details key={q}>
            <summary><h3>{q}</h3></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <p className="links">
        <a className="link" href={`tel:${PHONE.replace(/ /g, '')}`}>{PHONE}</a>
        <Out href={WHATSAPP}>WhatsApp</Out>
        <Out href={LINKEDIN}>LinkedIn</Out>
      </p>
    </section>
  );
}

/** WhatsApp-style glyph: speech bubble with a handset. */
function WaGlyph() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.6a9.4 9.4 0 0 0-8.1 14.2L2.6 21.4l4.7-1.3A9.4 9.4 0 1 0 12 2.6z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
      <path transform="translate(6.2 6.2) scale(.48)" fill="#fff" d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
    </svg>
  );
}
