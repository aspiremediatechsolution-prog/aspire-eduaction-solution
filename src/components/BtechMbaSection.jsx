import { useState } from 'react';
import { Link } from 'react-router-dom';
import { btechIndiaData, mbaIndiaData } from '../data/btechMbaData';

export function BtechMbaSection() {
  const [activeTrack, setActiveTrack] = useState('btech'); // 'btech' | 'mba'
  const data = activeTrack === 'btech' ? btechIndiaData : mbaIndiaData;

  return (
    <section
      className="section btech-mba-section"
      id="btech-mba-section"
      aria-labelledby="btech-mba-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">India Programs Expansion</span>
          <h2 id="btech-mba-heading">
            Explore <span className="gradient-text">B.Tech &amp; MBA</span> in India
          </h2>
          <p>
            Beyond medical counselling, explore key India-only engineering and management program
            details, top campuses, exams, specializations, and fee bands.
          </p>

          <div
            className="btech-mba-tabs"
            role="tablist"
            aria-label="Choose B.Tech or MBA program overview"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'btech'}
              className={`btech-mba-tab${activeTrack === 'btech' ? ' active' : ''}`}
              onClick={() => setActiveTrack('btech')}
            >
              <span aria-hidden="true">💻</span> B.Tech (Engineering)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTrack === 'mba'}
              className={`btech-mba-tab${activeTrack === 'mba' ? ' active' : ''}`}
              onClick={() => setActiveTrack('mba')}
            >
              <span aria-hidden="true">📊</span> MBA / PGDM (Management)
            </button>
          </div>
        </div>

        <div className="btech-mba-panel" role="tabpanel">
          <div className="btech-mba-intro-bar">
            <div>
              <span className="btech-mba-eyebrow">{data.eyebrow}</span>
              <h3>{data.title}</h3>
              <p>{data.summary}</p>
            </div>
            <Link to="/#contact-section" className="btn btn-primary btech-mba-cta">
              Get Guidance &rarr;
            </Link>
          </div>

          <div className="btech-mba-stats">
            {data.stats.map((stat) => (
              <div key={stat.label} className="btech-mba-stat-card">
                <span className="btech-mba-stat-emoji" aria-hidden="true">
                  {stat.emoji}
                </span>
                <div>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="btech-mba-colleges-grid">
            {data.colleges.map((college) => (
              <article key={college.name} className="btech-mba-college-card">
                <div className="btech-mba-card-top">
                  <span className="btech-mba-type-pill">{college.type}</span>
                  <span className="btech-mba-exam-tag">{college.exam}</span>
                </div>
                <h4>{college.name}</h4>
                <p className="btech-mba-loc">
                  <span aria-hidden="true">📍</span> {college.location}
                </p>
                <p className="btech-mba-desc">{college.highlight}</p>
              </article>
            ))}
          </div>

          <div className="btech-mba-details-grid">
            <div className="btech-mba-detail-box">
              <h4>
                <span aria-hidden="true">🎓</span> Popular Specializations
              </h4>
              <div className="btech-mba-chip-list">
                {data.specializations.map((spec) => (
                  <span key={spec} className="btech-mba-chip">
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="btech-mba-detail-box">
              <h4>
                <span aria-hidden="true">📝</span> Major Entrance Exams
              </h4>
              <div className="btech-mba-chip-list">
                {data.exams.map((exam) => (
                  <span key={exam} className="btech-mba-chip btech-mba-chip--amber">
                    {exam}
                  </span>
                ))}
              </div>
            </div>

            <div className="btech-mba-detail-box">
              <h4>
                <span aria-hidden="true">💰</span> Approximate Fee Ranges
              </h4>
              <ul className="btech-mba-fee-list">
                {data.fees.map((fee) => (
                  <li key={fee.label}>
                    <div>
                      <strong>{fee.label}</strong>
                      <span>{fee.note}</span>
                    </div>
                    <span className="btech-mba-fee-range">{fee.range}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="btech-mba-detail-box">
              <h4>
                <span aria-hidden="true">🧭</span> Admission Pathways
              </h4>
              <ul className="btech-mba-pathway-list">
                {data.pathways.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              {data.regulatoryNote ? (
                <p className="btech-mba-reg-note">{data.regulatoryNote}</p>
              ) : null}
            </div>
          </div>

          <p className="btech-mba-source-note">
            Reference overview compiled for India-only programs from{' '}
            <a href="https://collegebuddha.com/" target="_blank" rel="noopener noreferrer">
              collegebuddha.com &#8599;
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
