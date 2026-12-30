import { useId, useMemo, useState } from 'react';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { deemedColleges } from '../data/deemedColleges';
import { neetPgCollegeGroups } from '../data/neetPgColleges';
import { AspireIcon } from './AspireIcon';

const REGIONS = ['All', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Delhi & North', 'Other States'];

const QUOTA_OPTIONS = [
  { id: 'management', label: 'Management Quota', hint: 'Open to 213+ NEET qualifiers' },
  { id: 'merit', label: 'Merit / AIQ', hint: 'High score / rank priority' },
  { id: 'nri', label: 'NRI / Sponsored', hint: 'Flexible cutoff + NRI affidavit' },
];

const BUDGET_PRESETS = {
  'state-mbbs': {
    label: 'Private State MBBS',
    years: 4.5,
    minLakhs: 8,
    maxLakhs: 18,
    defaultLakhs: 12,
    depositLakhs: 2.0,
    hostelAnnual: 1.6,
  },
  'deemed-mbbs': {
    label: 'Deemed University MBBS',
    years: 4.5,
    minLakhs: 14,
    maxLakhs: 26,
    defaultLakhs: 19,
    depositLakhs: 3.0,
    hostelAnnual: 1.9,
  },
  'nri-mbbs': {
    label: 'NRI / Sponsored MBBS',
    years: 4.5,
    minLakhs: 24,
    maxLakhs: 45,
    defaultLakhs: 32,
    depositLakhs: 5.0,
    hostelAnnual: 2.2,
  },
  'pg-mdms': {
    label: 'NEET PG (MD / MS)',
    years: 3.0,
    minLakhs: 18,
    maxLakhs: 55,
    defaultLakhs: 30,
    depositLakhs: 2.5,
    hostelAnnual: 2.0,
  },
};

function computeUgFit(score, quota, rankNum) {
  if (quota === 'nri') {
    return score >= 213 ? 'NRI Eligible' : 'Borderline Qualifying';
  }
  if (quota === 'management') {
    if (score >= 480) return 'High Match';
    if (score >= 320 || rankNum > 20) return 'Target Match';
    return 'Counselling Review';
  }
  // merit
  if (score >= 580) return 'High Match';
  if (score >= 460 && rankNum > 25) return 'Target Match';
  return 'Mgmt / NRI Backup';
}

export function CollegePredictorSection() {
  const { openEnquiryModal } = useEnquiryModal();

  const tabBaseId = useId();
  const [activeTool, setActiveTool] = useState('predictor'); // 'predictor' | 'calculator'

  // Predictor State
  const [track, setTrack] = useState('MBBS'); // 'MBBS' | 'NEET PG'
  const [score, setScore] = useState(465);
  const [quota, setQuota] = useState('management');
  const [region, setRegion] = useState('All');

  // Calculator State
  const [presetKey, setPresetKey] = useState('deemed-mbbs');
  const [annualTuition, setAnnualTuition] = useState(BUDGET_PRESETS['deemed-mbbs'].defaultLakhs);
  const [includeHostel, setIncludeHostel] = useState(true);
  const [includeDeposit, setIncludeDeposit] = useState(true);

  const preset = BUDGET_PRESETS[presetKey];

  const handlePresetChange = (nextKey) => {
    setPresetKey(nextKey);
    setAnnualTuition(BUDGET_PRESETS[nextKey].defaultLakhs);
  };

  const predictedColleges = useMemo(() => {
    if (track === 'MBBS') {
      const pool =
        region === 'All'
          ? deemedColleges
          : deemedColleges.filter((c) => c.region === region);

      const offset = score >= 560 ? 0 : score >= 440 ? 6 : score >= 320 ? 14 : 22;
      const ordered = [...pool.slice(offset), ...pool.slice(0, offset)];
      return ordered.slice(0, 6).map((c) => {
        const rankNum = Number(c.rank) || 30;
        return {
          id: `mbbs-${c.rank}`,
          name: c.name,
          location: c.location,
          state: c.state,
          rank: c.rank,
          image: c.image,
          track: 'MBBS',
          fit: computeUgFit(score, quota, rankNum),
          note: c.description,
        };
      });
    }

    // NEET PG pool
    const regionMap = {
      All: null,
      Maharashtra: 'maharashtra',
      Karnataka: 'karnataka',
      'Tamil Nadu': 'tamil-nadu',
      'Delhi & North': 'uttar-pradesh',
      'Other States': 'deemed-universities',
    };
    const targetGroupId = regionMap[region];
    const groups = targetGroupId
      ? neetPgCollegeGroups.filter((g) => g.id === targetGroupId)
      : neetPgCollegeGroups.slice(0, 4);

    const flat = [];
    for (const grp of groups) {
      for (const raw of grp.colleges) {
        const comma = raw.lastIndexOf(',');
        const name = comma === -1 ? raw : raw.slice(0, comma).trim();
        const city = comma === -1 ? grp.state : raw.slice(comma + 1).trim();
        flat.push({
          id: `pg-${grp.id}-${name}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
          name,
          location: `${city}, ${grp.state}`,
          state: grp.state,
          track: 'NEET PG (MD/MS)',
          fit:
            quota === 'nri'
              ? 'PG NRI / Institutional'
              : score >= 520
                ? 'Clinical Branch Fit'
                : 'Target Clinical/Para',
          note: `${grp.badge} · Stipend & Bond Verified`,
        });
      }
    }
    const start = score >= 540 ? 0 : score >= 430 ? 4 : 8;
    const rotated = [...flat.slice(start), ...flat.slice(0, start)];
    return rotated.slice(0, 6);
  }, [track, score, quota, region]);

  const budgetBreakdown = useMemo(() => {
    const tuitionTotal = +(annualTuition * preset.years).toFixed(2);
    const hostelYears = Math.ceil(preset.years);
    const hostelTotal = includeHostel ? +(preset.hostelAnnual * hostelYears).toFixed(2) : 0;
    const depositTotal = includeDeposit ? preset.depositLakhs : 0;
    const grandTotal = +(tuitionTotal + hostelTotal + depositTotal).toFixed(2);
    const tuitionPct = grandTotal > 0 ? Math.round((tuitionTotal / grandTotal) * 100) : 100;
    const hostelPct = grandTotal > 0 ? Math.round((hostelTotal / grandTotal) * 100) : 0;
    const depositPct = Math.max(0, 100 - tuitionPct - hostelPct);

    return {
      tuitionTotal,
      hostelTotal,
      depositTotal,
      grandTotal,
      tuitionPct,
      hostelPct,
      depositPct,
      hostelYears,
    };
  }, [annualTuition, preset, includeHostel, includeDeposit]);

  const handleSendPredictorWhatsApp = () => {
    const names = predictedColleges.map((c, i) => `${i + 1}. ${c.name}`).join('%0A');
    const msg =
      `*Aspire Smart Predictor Result*%0A%0A` +
      `*Track:* ${track}%0A` +
      `*NEET Score:* ${score}%0A` +
      `*Quota:* ${quota.toUpperCase()}%0A` +
      `*Region:* ${region}%0A%0A` +
      `*Top Matched Colleges:*%0A${names}%0A%0APlease share exact cutoffs and fees.`;
    window.open(`https://wa.me/919115030555?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      className="section predictor-section"
      id="predictor-section"
      aria-labelledby="predictor-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">Interactive Counselling Tools</span>
          <h2 id="predictor-heading">
            Smart <span className="gradient-text">College Predictor &amp; Budget</span> Planner
          </h2>
          <p>
            Instantly discover matching MBBS &amp; NEET PG colleges for your score, shortlist
            favorites, and estimate total course fees
          </p>

          <div
            className="predictor-mode-tabs"
            role="tablist"
            aria-label="Counselling planning tools"
          >
            <button
              type="button"
              id={`${tabBaseId}-pred`}
              role="tab"
              aria-selected={activeTool === 'predictor'}
              className={`predictor-mode-tab${activeTool === 'predictor' ? ' active' : ''}`}
              onClick={() => setActiveTool('predictor')}
            >
              <AspireIcon name="target" size={16} /> NEET College Predictor
            </button>
            <button
              type="button"
              id={`${tabBaseId}-calc`}
              role="tab"
              aria-selected={activeTool === 'calculator'}
              className={`predictor-mode-tab${activeTool === 'calculator' ? ' active' : ''}`}
              onClick={() => setActiveTool('calculator')}
            >
              <AspireIcon name="calculator" size={16} /> Total Budget Estimator
            </button>
          </div>
        </div>

        {/* TAB 1: PREDICTOR */}
        <div
          role="tabpanel"
          aria-labelledby={`${tabBaseId}-pred`}
          hidden={activeTool !== 'predictor'}
        >
          <div className="predictor-workbench">
            <div className="predictor-controls-card">
              <div className="predictor-controls-head">
                <span className="predictor-kicker">Configure Your Profile</span>
                <h3>Score &amp; Preference Filter</h3>
              </div>

              <div className="predictor-field">
                <span className="predictor-label">Admission Track</span>
                <div className="predictor-segmented">
                  <button
                    type="button"
                    className={`predictor-seg-btn${track === 'MBBS' ? ' active' : ''}`}
                    aria-pressed={track === 'MBBS'}
                    onClick={() => setTrack('MBBS')}
                  >
                    MBBS (NEET UG)
                  </button>
                  <button
                    type="button"
                    className={`predictor-seg-btn${track === 'NEET PG' ? ' active' : ''}`}
                    aria-pressed={track === 'NEET PG'}
                    onClick={() => setTrack('NEET PG')}
                  >
                    NEET PG (MD / MS)
                  </button>
                </div>
              </div>

              <div className="predictor-field">
                <div className="predictor-label-row">
                  <label htmlFor="predictor-score-range" className="predictor-label">
                    {track === 'MBBS' ? 'Your NEET UG Score' : 'Your NEET PG Score'}
                  </label>
                  <span className="predictor-score-readout">{score} / 720</span>
                </div>
                <input
                  id="predictor-score-range"
                  type="range"
                  min="200"
                  max="720"
                  step="5"
                  value={score}
                  onChange={(e) => setScore(Number(e.target.value))}
                  className="predictor-range-slider"
                />
                <div className="predictor-range-ticks" aria-hidden="true">
                  <span>200</span>
                  <span>350</span>
                  <span>500</span>
                  <span>650+</span>
                </div>
              </div>

              <div className="predictor-field">
                <span className="predictor-label">Preferred Quota</span>
                <div className="predictor-quota-list">
                  {QUOTA_OPTIONS.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      className={`predictor-quota-btn${quota === q.id ? ' active' : ''}`}
                      aria-pressed={quota === q.id}
                      onClick={() => setQuota(q.id)}
                    >
                      <strong>{q.label}</strong>
                      <span>{q.hint}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="predictor-field">
                <label htmlFor="predictor-region-select" className="predictor-label">
                  Preferred Region / State
                </label>
                <select
                  id="predictor-region-select"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="contact-form-control"
                >
                  {REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r === 'All' ? 'All India (Top Picks)' : r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="predictor-controls-actions">
                <button
                  type="button"
                  className="btn btn-whatsapp predictor-wa-btn"
                  onClick={handleSendPredictorWhatsApp}
                >
                  <AspireIcon name="message" size={17} /> Get Full Cutoff PDF on WhatsApp
                </button>
              </div>
            </div>

            <div className="predictor-results-panel">
              <div className="predictor-results-header">
                <div>
                  <span className="predictor-results-tag">
                    {track} &middot; {quota.toUpperCase()} &middot; Score {score}
                  </span>
                  <h3>Top {predictedColleges.length} Matched Colleges</h3>
                </div>
                <button
                  type="button"
                  className="predictor-counsel-link"
                  onClick={() => openEnquiryModal({ program: track })}
                >
                  Talk to Counsellor &rarr;
                </button>
              </div>

              <div className="predictor-results-grid">
                {predictedColleges.map((college) => (
                  <article key={college.id} className="predictor-college-card">
                    <div className="predictor-college-top">
                      <span className="predictor-fit-badge">{college.fit}</span>
                      {college.rank ? (
                        <span className="predictor-rank-tag">Rank #{college.rank}</span>
                      ) : (
                        <span className="predictor-rank-tag">{college.state}</span>
                      )}
                    </div>
                    <h4>{college.name}</h4>
                    <p className="predictor-college-loc">
                      <AspireIcon name="pin" size={13} /> {college.location}
                    </p>
                    <p className="predictor-college-desc">{college.note}</p>
                    <div className="predictor-college-footer">
                      <button
                        type="button"
                        className="predictor-enquire-btn"
                        onClick={() => openEnquiryModal({ program: track })}
                      >
                        Check Cutoffs &amp; Fees &rarr;
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TAB 2: BUDGET ESTIMATOR */}
        <div
          role="tabpanel"
          aria-labelledby={`${tabBaseId}-calc`}
          hidden={activeTool !== 'calculator'}
        >
          <div className="calculator-workbench">
            <div className="calculator-controls">
              <div className="predictor-controls-head">
                <span className="predictor-kicker">Transparent Planning</span>
                <h3>Estimate Total Course Budget</h3>
              </div>

              <div className="predictor-field">
                <span className="predictor-label">Select Seat Category</span>
                <div className="calculator-preset-grid">
                  {Object.entries(BUDGET_PRESETS).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      className={`predictor-quota-btn${presetKey === key ? ' active' : ''}`}
                      aria-pressed={presetKey === key}
                      onClick={() => handlePresetChange(key)}
                    >
                      <strong>{item.label}</strong>
                      <span>{item.years} Years Tuition</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="predictor-field">
                <div className="predictor-label-row">
                  <label htmlFor="calc-tuition-range" className="predictor-label">
                    Estimated Annual Tuition Fee
                  </label>
                  <span className="predictor-score-readout">
                    &#8377;{annualTuition} Lakhs / yr
                  </span>
                </div>
                <input
                  id="calc-tuition-range"
                  type="range"
                  min={preset.minLakhs}
                  max={preset.maxLakhs}
                  step="0.5"
                  value={annualTuition}
                  onChange={(e) => setAnnualTuition(Number(e.target.value))}
                  className="predictor-range-slider"
                />
                <div className="predictor-range-ticks" aria-hidden="true">
                  <span>&#8377;{preset.minLakhs}L</span>
                  <span>&#8377;{Math.round((preset.minLakhs + preset.maxLakhs) / 2)}L</span>
                  <span>&#8377;{preset.maxLakhs}L</span>
                </div>
              </div>

              <div className="calculator-toggles">
                <label className="calculator-check-row">
                  <input
                    type="checkbox"
                    checked={includeHostel}
                    onChange={(e) => setIncludeHostel(e.target.checked)}
                  />
                  <span>
                    Include Hostel &amp; Mess (~&#8377;{preset.hostelAnnual}L / yr &times;{' '}
                    {budgetBreakdown.hostelYears} yrs)
                  </span>
                </label>

                <label className="calculator-check-row">
                  <input
                    type="checkbox"
                    checked={includeDeposit}
                    onChange={(e) => setIncludeDeposit(e.target.checked)}
                  />
                  <span>
                    Include One-Time Refundable Caution Deposit (~&#8377;{preset.depositLakhs}L)
                  </span>
                </label>
              </div>
            </div>

            <div className="calculator-summary-card">
              <span className="calculator-summary-eyebrow">{preset.label} Estimate</span>
              <div className="calculator-grand-total">
                <strong>&#8377;{budgetBreakdown.grandTotal} Lakhs</strong>
                <span>Estimated Total Outlay ({preset.years} yrs tuition)</span>
              </div>

              <div
                className="calculator-bar-track"
                role="img"
                aria-label={`Tuition ${budgetBreakdown.tuitionPct}%, Hostel ${budgetBreakdown.hostelPct}%, Security Deposit ${budgetBreakdown.depositPct}%`}
              >
                <span
                  className="calculator-bar-seg seg-tuition"
                  style={{ width: `${budgetBreakdown.tuitionPct}%` }}
                />
                {budgetBreakdown.hostelTotal > 0 ? (
                  <span
                    className="calculator-bar-seg seg-hostel"
                    style={{ width: `${budgetBreakdown.hostelPct}%` }}
                  />
                ) : null}
                {budgetBreakdown.depositTotal > 0 ? (
                  <span
                    className="calculator-bar-seg seg-deposit"
                    style={{ width: `${budgetBreakdown.depositPct}%` }}
                  />
                ) : null}
              </div>

              <div className="calculator-breakdown-list">
                <div className="calculator-breakdown-row">
                  <span className="calc-dot dot-tuition" aria-hidden="true" />
                  <span>Tuition Fee ({preset.years} yrs)</span>
                  <strong>&#8377;{budgetBreakdown.tuitionTotal}L</strong>
                </div>
                <div className="calculator-breakdown-row">
                  <span className="calc-dot dot-hostel" aria-hidden="true" />
                  <span>Hostel &amp; Mess ({budgetBreakdown.hostelYears} yrs)</span>
                  <strong>&#8377;{budgetBreakdown.hostelTotal}L</strong>
                </div>
                <div className="calculator-breakdown-row">
                  <span className="calc-dot dot-deposit" aria-hidden="true" />
                  <span>Refundable Caution Deposit</span>
                  <strong>&#8377;{budgetBreakdown.depositTotal}L</strong>
                </div>
              </div>

              <p className="calculator-disclaimer">
                * Indicative planning estimate. Actual college tuition, NRI fees, and stipend
                offsets vary by state authority and university schedule.
              </p>

              <button
                type="button"
                className="btn btn-primary calculator-cta-btn"
                onClick={() =>
                  openEnquiryModal({
                    program: presetKey === 'pg-mdms' ? 'NEET PG' : 'MBBS',
                  })
                }
              >
                Get Exact College-Wise Fee Sheet &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
