import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { deemedColleges } from '../data/deemedColleges';
import { neetPgCollegeGroups, totalNeetPgColleges } from '../data/neetPgColleges';

const FEATURED_MBBS_RANKS = ['27', '50', '23', '06'];

const FEATURED_PG_PICKS = [
  {
    groupId: 'karnataka',
    collegeName: "St. John's Medical College, Bengaluru",
    monogram: 'SJ',
    highlight: 'Top Clinical Exposure',
  },
  {
    groupId: 'maharashtra',
    collegeName: 'K.J. Somaiya Medical College, Mumbai',
    monogram: 'KJ',
    highlight: 'Mumbai Metro Campus',
  },
  {
    groupId: 'tamil-nadu',
    collegeName: 'PSG Institute of Medical Sciences, Coimbatore',
    monogram: 'PS',
    highlight: 'Premier MD / MS Hub',
  },
  {
    groupId: 'punjab',
    collegeName: 'Dayanand Medical College, Ludhiana',
    monogram: 'DM',
    highlight: 'High Patient Load',
  },
];

export function HomeCollegeShowcase() {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'mbbs' | 'neet-pg'

  const mbbsPicks = useMemo(
    () =>
      FEATURED_MBBS_RANKS.map((rank) =>
        deemedColleges.find((college) => college.rank === rank)
      ).filter(Boolean),
    []
  );

  const pgPicks = useMemo(
    () =>
      FEATURED_PG_PICKS.map((pick) => {
        const group = neetPgCollegeGroups.find((g) => g.id === pick.groupId);
        if (!group) return null;
        const found = group.colleges.find((c) => c === pick.collegeName) || group.colleges[0];
        const lastComma = found.lastIndexOf(',');
        const title = lastComma === -1 ? found : found.slice(0, lastComma).trim();
        const city = lastComma === -1 ? group.state : found.slice(lastComma + 1).trim();
        return {
          ...pick,
          title,
          city,
          state: group.state,
          authority: group.badge,
        };
      }).filter(Boolean),
    []
  );

  const showMbbs = activeTab === 'all' || activeTab === 'mbbs';
  const showPg = activeTab === 'all' || activeTab === 'neet-pg';

  return (
    <section
      className="section featured-colleges-section"
      id="featured-colleges-section"
      aria-labelledby="featured-colleges-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">Top Medical Institutions</span>
          <h2 id="featured-colleges-heading">
            Featured <span className="gradient-text">MBBS &amp; NEET PG</span> Colleges
          </h2>
          <p>
            A curated glimpse of India&apos;s premier undergraduate MBBS and postgraduate MD/MS
            medical colleges
          </p>

          <div className="featured-tabs" role="group" aria-label="Filter featured colleges">
            <button
              type="button"
              className={`featured-tab-btn${activeTab === 'all' ? ' active' : ''}`}
              aria-pressed={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
            >
              Both MBBS &amp; NEET PG
            </button>
            <button
              type="button"
              className={`featured-tab-btn${activeTab === 'mbbs' ? ' active' : ''}`}
              aria-pressed={activeTab === 'mbbs'}
              onClick={() => setActiveTab('mbbs')}
            >
              MBBS Colleges (4)
            </button>
            <button
              type="button"
              className={`featured-tab-btn${activeTab === 'neet-pg' ? ' active' : ''}`}
              aria-pressed={activeTab === 'neet-pg'}
              onClick={() => setActiveTab('neet-pg')}
            >
              NEET PG Colleges (4)
            </button>
          </div>
        </div>

        {/* MBBS Featured Strip */}
        {showMbbs ? (
          <div className="featured-group-block">
            <div className="featured-group-header">
              <div>
                <span className="featured-group-tag featured-tag-ug">UG &bull; MBBS</span>
                <h3>Top MBBS Deemed Universities</h3>
              </div>
              <Link to="/mbbs#deemed-universities-section" className="featured-view-all-link">
                View All {deemedColleges.length} MBBS Colleges &#8594;
              </Link>
            </div>

            <div className="featured-mbbs-grid">
              {mbbsPicks.map((college) => (
                <article key={college.rank} className="featured-mbbs-card">
                  <div className="featured-mbbs-media">
                    <img src={college.image} alt={college.alt} loading="lazy" />
                    <span className="featured-rank-pill">#{college.rank}</span>
                    <span className="featured-state-chip">{college.state}</span>
                  </div>
                  <div className="featured-mbbs-body">
                    <span className="featured-course-chip">MBBS &bull; NMC Recognized</span>
                    <h4>{college.name}</h4>
                    <p className="featured-loc">
                      <span aria-hidden="true">&#128205;</span> {college.location}
                    </p>
                    <p className="featured-desc">{college.description}</p>
                    <div className="featured-card-footer">
                      <Link to="/mbbs" className="featured-card-link">
                        MBBS Details &#8594;
                      </Link>
                      <Link to="/#contact-section" className="featured-card-enquire">
                        Enquire
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {/* NEET PG Featured Strip */}
        {showPg ? (
          <div className="featured-group-block">
            <div className="featured-group-header">
              <div>
                <span className="featured-group-tag featured-tag-pg">PG &bull; MD / MS</span>
                <h3>Top NEET PG (MD/MS) Medical Colleges</h3>
              </div>
              <Link to="/neet-pg#pg-colleges-section" className="featured-view-all-link">
                View All {totalNeetPgColleges} NEET PG Colleges &#8594;
              </Link>
            </div>

            <div className="featured-pg-grid">
              {pgPicks.map((college) => (
                <article key={college.title} className="featured-pg-card">
                  <div className="featured-pg-top">
                    <div className="featured-pg-crest" aria-hidden="true">
                      {college.monogram}
                    </div>
                    <span className="featured-pg-badge">MD / MS</span>
                  </div>
                  <h4>{college.title}</h4>
                  <p className="featured-loc">
                    <span aria-hidden="true">&#128205;</span> {college.city}, {college.state}
                  </p>
                  <div className="featured-pg-meta">
                    <span className="featured-pg-highlight">{college.highlight}</span>
                    <span className="featured-pg-authority">{college.authority}</span>
                  </div>
                  <div className="featured-card-footer">
                    <Link to="/neet-pg#pg-colleges-section" className="featured-card-link">
                      PG Directory &#8594;
                    </Link>
                    <Link to="/neet-pg#contact-section" className="featured-card-enquire">
                      Cutoffs
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {/* Bottom Dual CTA */}
        <div className="featured-bottom-actions">
          <Link to="/mbbs#deemed-universities-section" className="btn btn-primary">
            Explore All {deemedColleges.length} MBBS Colleges &#8594;
          </Link>
          <Link to="/neet-pg#pg-colleges-section" className="btn btn-gold">
            Explore All {totalNeetPgColleges} NEET PG Colleges &#8594;
          </Link>
        </div>
      </div>
    </section>
  );
}
