import { useMemo } from 'react';

const VARIANT_ORBITS = {
  home: [
    { emoji: '🩺', cls: 'med3d-orb--1' },
    { emoji: '🎓', cls: 'med3d-orb--2' },
    { emoji: '👨‍⚕️', cls: 'med3d-orb--3' },
    { emoji: '🧬', cls: 'med3d-orb--4' },
    { emoji: '📚', cls: 'med3d-orb--5' },
    { emoji: '👩‍⚕️', cls: 'med3d-orb--6' },
  ],
  mbbs: [
    { emoji: '🩺', cls: 'med3d-orb--1' },
    { emoji: '📚', cls: 'med3d-orb--2' },
    { emoji: '🏥', cls: 'med3d-orb--3' },
    { emoji: '🎓', cls: 'med3d-orb--4' },
    { emoji: '💊', cls: 'med3d-orb--5' },
    { emoji: '🧑‍⚕️', cls: 'med3d-orb--6' },
  ],
  'neet-pg': [
    { emoji: '🔬', cls: 'med3d-orb--1' },
    { emoji: '🧠', cls: 'med3d-orb--2' },
    { emoji: '👨‍⚕️', cls: 'med3d-orb--3' },
    { emoji: '🩺', cls: 'med3d-orb--4' },
    { emoji: '💉', cls: 'med3d-orb--5' },
    { emoji: '👩‍⚕️', cls: 'med3d-orb--6' },
  ],
  'md-ms': [
    { emoji: '👨‍⚕️', cls: 'med3d-orb--1' },
    { emoji: '🏥', cls: 'med3d-orb--2' },
    { emoji: '🧬', cls: 'med3d-orb--3' },
    { emoji: '🔬', cls: 'med3d-orb--4' },
    { emoji: '📖', cls: 'med3d-orb--5' },
    { emoji: '🩺', cls: 'med3d-orb--6' },
  ],
  about: [
    { emoji: '🎓', cls: 'med3d-orb--1' },
    { emoji: '👩‍⚕️', cls: 'med3d-orb--2' },
    { emoji: '🤝', cls: 'med3d-orb--3' },
    { emoji: '🩺', cls: 'med3d-orb--4' },
    { emoji: '📚', cls: 'med3d-orb--5' },
    { emoji: '🌟', cls: 'med3d-orb--6' },
  ],
  privacy: [
    { emoji: '🛡️', cls: 'med3d-orb--1' },
    { emoji: '🩺', cls: 'med3d-orb--2' },
    { emoji: '🎓', cls: 'med3d-orb--3' },
    { emoji: '📋', cls: 'med3d-orb--4' },
  ],
};

const CAMPUS_STRIP_ITEMS = [
  { emoji: '🩺', title: 'Clinical Training', desc: 'Hands-on hospital rounds' },
  { emoji: '🎓', title: 'MBBS & MD/MS', desc: 'UG & PG pathways' },
  { emoji: '👨‍⚕️', title: 'Future Doctors', desc: '1,000+ guided aspirants' },
  { emoji: '🧬', title: 'Research & Labs', desc: 'Modern NMC campuses' },
  { emoji: '📚', title: 'NEET Prep Flow', desc: 'Smart cutoff strategy' },
  { emoji: '🏥', title: 'Teaching Hospitals', desc: 'High OPD patient load' },
  { emoji: '👩‍⚕️', title: 'Resident Life', desc: 'Verified stipend audits' },
  { emoji: '🔬', title: 'Diagnostics Tech', desc: 'Top specialty exposure' },
];

const SCROLL_3D_BANDS = {
  home: [
    { emoji: '🩺', label: 'Doctor Mentorship', sub: 'UG & PG guidance' },
    { emoji: '🎓', label: 'MBBS Aspirants', sub: '200+ campuses' },
    { emoji: '🧬', label: 'Clinical Excellence', sub: 'Verified labs & OPD' },
    { emoji: '📚', label: 'Cutoff Research', sub: 'Smart round order' },
  ],
  mbbs: [
    { emoji: '🎓', label: 'NEET UG Track', sub: '58+ deemed colleges' },
    { emoji: '🩺', label: '5.5 Yr MBBS', sub: 'Incl. 1 yr internship' },
    { emoji: '🏥', label: 'Teaching Hospitals', sub: 'High bedside exposure' },
    { emoji: '📚', label: 'Fee Transparency', sub: 'Full budget sheet' },
  ],
  'neet-pg': [
    { emoji: '🔬', label: 'MD Specialties', sub: 'Radio, Medicine, Derma' },
    { emoji: '👨‍⚕️', label: 'MS Surgery', sub: 'Ortho, OBG, General' },
    { emoji: '🧠', label: 'DNB Hospitals', sub: 'Clinical training hubs' },
    { emoji: '💊', label: 'Stipend & Bond', sub: 'Verified hospital data' },
  ],
  'md-ms': [
    { emoji: '👩‍⚕️', label: 'Resident Advisory', sub: 'Branch-first mapping' },
    { emoji: '🏥', label: '70,000+ PG Seats', sub: 'AIQ, Deemed & State' },
    { emoji: '🧬', label: 'Diagnostic Branches', sub: 'Modern imaging labs' },
    { emoji: '📋', label: 'Round Strategy', sub: 'Round 1 to Stray' },
  ],
  about: [
    { emoji: '🎓', label: 'Since 2013', sub: 'Over a decade advising' },
    { emoji: '👨‍⚕️', label: '1,000+ Doctors', sub: 'Guided to top seats' },
    { emoji: '🩺', label: '50+ Advisors', sub: 'Dedicated medical desk' },
    { emoji: '🤝', label: 'Honest Guidance', sub: 'Zero hidden surprises' },
  ],
  privacy: [
    { emoji: '🛡️', label: 'Student Privacy', sub: 'Confidential enquiries' },
    { emoji: '📋', label: 'Clear Handling', sub: 'Transparent data policy' },
    { emoji: '🩺', label: 'Trusted Desk', sub: 'Direct WhatsApp flow' },
    { emoji: '🎓', label: 'Family First', sub: 'No third-party sales' },
  ],
};

export function HeroFloatingMedical3D({ variant = 'home', tone = 'dark' }) {
  const items = VARIANT_ORBITS[variant] || VARIANT_ORBITS.home;

  return (
    <div
      className={`med3d-orbit-layer${tone === 'light' ? ' med3d-orbit-layer--light' : ''}`}
      aria-hidden="true"
    >
      {items.map((item) => (
        <div key={item.cls} className={`med3d-orb ${item.cls}`}>
          <span className="med3d-orb-shine" />
          <span className="med3d-orb-emoji">{item.emoji}</span>
        </div>
      ))}
    </div>
  );
}

export function MedicalCampus3DStrip() {
  const doubled = useMemo(() => [...CAMPUS_STRIP_ITEMS, ...CAMPUS_STRIP_ITEMS], []);

  return (
    <section
      className="med3d-strip-section"
      aria-label="Doctor and medical student highlights"
    >
      <div className="med3d-strip-viewport">
        <div className="med3d-strip-track">
          {doubled.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="med3d-pill-card"
              aria-hidden={idx >= CAMPUS_STRIP_ITEMS.length ? true : undefined}
            >
              <span className="med3d-pill-icon" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="med3d-pill-copy">
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Scroll3DParallaxBand({ variant = 'home' }) {
  const cards = SCROLL_3D_BANDS[variant] || SCROLL_3D_BANDS.home;

  return (
    <section
      className="med3d-scroll-band"
      aria-label="Medical education 3D highlights"
    >
      <div className="med3d-band-deco med3d-band-deco--left" aria-hidden="true">
        🩺
      </div>
      <div className="med3d-band-deco med3d-band-deco--right" aria-hidden="true">
        🎓
      </div>

      <div className="container">
        <div className="med3d-band-grid">
          {cards.map((card, idx) => (
            <div
              key={card.label}
              className={`med3d-band-card med3d-band-card--${idx + 1}`}
            >
              <div className="med3d-band-badge" aria-hidden="true">
                <span className="med3d-orb-shine" />
                <span>{card.emoji}</span>
              </div>
              <strong>{card.label}</strong>
              <span>{card.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
