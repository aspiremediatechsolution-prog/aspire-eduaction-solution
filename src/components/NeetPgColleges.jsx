import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { neetPgCollegeGroups, totalNeetPgColleges } from '../data/neetPgColleges';

function splitCollegeAndCity(rawName, fallbackState) {
  const lastComma = rawName.lastIndexOf(',');
  if (lastComma === -1) {
    return { title: rawName, city: fallbackState };
  }
  const title = rawName.slice(0, lastComma).trim();
  const city = rawName.slice(lastComma + 1).trim();
  return { title, city: city || fallbackState };
}

function getCollegeMonogram(title) {
  const words = title
    .replace(/[^a-zA-Z\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 0 && !['of', 'and', 'for', 'the', 'in'].includes(w.toLowerCase()));
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return title.slice(0, 2).toUpperCase();
}

export function NeetPgColleges() {
  const [selectedGroupId, setSelectedGroupId] = useState('deemed-universities');
  const [searchQuery, setSearchQuery] = useState('');
  const [openGroups, setOpenGroups] = useState(() => ({
    'deemed-universities': true,
    karnataka: true,
  }));

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return neetPgCollegeGroups
      .filter((group) => selectedGroupId === 'all' || group.id === selectedGroupId)
      .map((group) => {
        const mapped = group.colleges.map((rawName, idx) => {
          const { title, city } = splitCollegeAndCity(rawName, group.state);
          return {
            num: idx + 1,
            rawName,
            title,
            city,
            monogram: getCollegeMonogram(title),
          };
        });

        if (!normalizedQuery) {
          return { ...group, items: mapped };
        }

        const stateMatches = group.state.toLowerCase().includes(normalizedQuery);
        const items = mapped.filter(
          (item) => stateMatches || item.rawName.toLowerCase().includes(normalizedQuery)
        );
        return { ...group, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedGroupId, normalizedQuery]);

  const matchingCollegeCount = useMemo(
    () => filteredGroups.reduce((sum, group) => sum + group.items.length, 0),
    [filteredGroups]
  );

  const isFilteredView = selectedGroupId !== 'all' || normalizedQuery.length > 0;

  const toggleGroup = (groupId) => {
    setOpenGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const expandAllGroups = () => {
    const next = {};
    for (const g of neetPgCollegeGroups) {
      next[g.id] = true;
    }
    setOpenGroups(next);
  };

  const collapseAllGroups = () => {
    setOpenGroups({});
  };

  const areAllExpanded = neetPgCollegeGroups.every((g) => Boolean(openGroups[g.id]));

  const resetFilters = () => {
    setSelectedGroupId('all');
    setSearchQuery('');
    expandAllGroups();
  };

  return (
    <section
      className="deemed-section pg-colleges-section"
      id="pg-colleges-section"
      aria-labelledby="pg-colleges-heading"
    >
      <div className="deemed-section-bg" />
      <div className="deemed-section-particles" aria-hidden="true">
        <div className="d-particle d-p1" />
        <div className="d-particle d-p2" />
        <div className="d-particle d-p3" />
        <div className="d-particle d-p4" />
        <div className="d-particle d-p5" />
      </div>
      <div className="deemed-section-grid-overlay" aria-hidden="true" />

      <div className="container">
        <div className="deemed-header reveal">
          <span className="deemed-badge">
            <span className="deemed-badge-dot" aria-hidden="true" />
            {totalNeetPgColleges} Medical Colleges &bull; {neetPgCollegeGroups.length} Categories
          </span>
          <h2 id="pg-colleges-heading" className="deemed-title">
            NEET PG (MD/MS) <span className="deemed-gradient-text">Medical Colleges</span> in India
          </h2>
          <p className="deemed-subtitle">
            Explore India&apos;s premier Deemed &amp; State-wise PG medical institutions (Without
            Fees &amp; Package Details)
          </p>

          <div className="pg-summary-strip">
            <div className="pg-summary-chip">
              <strong>{totalNeetPgColleges}+</strong>
              <span>PG Colleges</span>
            </div>
            <div className="pg-summary-chip">
              <strong>49</strong>
              <span>Deemed Universities</span>
            </div>
            <div className="pg-summary-chip">
              <strong>20</strong>
              <span>Indian States</span>
            </div>
            <div className="pg-summary-chip">
              <strong>MD / MS</strong>
              <span>All Clinical Branches</span>
            </div>
          </div>
        </div>

        {/* Glass Toolbar */}
        <div className="deemed-toolbar deemed-toolbar-glass">
          <div className="deemed-toolbar-top">
            <search className="deemed-search-box">
              <label htmlFor="pg-college-search" className="visually-hidden">
                Search NEET PG colleges by name, city, or state
              </label>
              <span className="deemed-search-icon" aria-hidden="true">
                &#128269;
              </span>
              <input
                id="pg-college-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search any PG college, city (e.g. Pune, Bengaluru), or state..."
                className="deemed-search-input"
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="deemed-search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                >
                  &times;
                </button>
              ) : null}
            </search>

            <div className="deemed-toolbar-right">
              <div className="pg-state-select-wrap">
                <label htmlFor="pg-state-select" className="visually-hidden">
                  Filter by State or University Type
                </label>
                <select
                  id="pg-state-select"
                  className="pg-state-select"
                  value={selectedGroupId}
                  onChange={(event) => setSelectedGroupId(event.target.value)}
                >
                  <option value="all">All States &amp; Deemed ({totalNeetPgColleges})</option>
                  {neetPgCollegeGroups.map((group) => (
                    <option key={group.id} value={group.id}>
                      {group.number}. {group.state} ({group.colleges.length})
                    </option>
                  ))}
                </select>
              </div>

              <span className="deemed-result-count">
                Showing <strong>{matchingCollegeCount}</strong> of {totalNeetPgColleges}
              </span>

              {!isFilteredView ? (
                <button
                  type="button"
                  className="pg-expand-all-btn"
                  onClick={areAllExpanded ? collapseAllGroups : expandAllGroups}
                >
                  {areAllExpanded ? 'Collapse All' : 'Expand All States'}
                </button>
              ) : null}
            </div>
          </div>

          <div className="deemed-filter-pills" role="group" aria-label="Filter by state">
            <button
              type="button"
              className={`deemed-filter-pill${selectedGroupId === 'all' ? ' active' : ''}`}
              aria-pressed={selectedGroupId === 'all'}
              onClick={() => setSelectedGroupId('all')}
            >
              <span>All States</span>
              <span className="deemed-pill-count">{totalNeetPgColleges}</span>
            </button>
            {neetPgCollegeGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                className={`deemed-filter-pill${selectedGroupId === group.id ? ' active' : ''}`}
                aria-pressed={selectedGroupId === group.id}
                onClick={() => setSelectedGroupId(group.id)}
              >
                <span>{group.state}</span>
                <span className="deemed-pill-count">{group.colleges.length}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Directory Groups */}
        {filteredGroups.length === 0 ? (
          <div className="deemed-empty-state">
            <p>
              No NEET PG medical colleges matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button type="button" className="btn btn-gold" onClick={resetFilters}>
              Show All {totalNeetPgColleges} Colleges
            </button>
          </div>
        ) : (
          <div className="pg-groups-stack">
            {filteredGroups.map((group) => {
              const isOpen = isFilteredView || Boolean(openGroups[group.id]);

              return (
                <div key={group.id} className={`pg-state-panel${isOpen ? ' open' : ''}`}>
                  <button
                    type="button"
                    className="pg-state-header"
                    aria-expanded={isOpen}
                    aria-controls={`pg-panel-${group.id}`}
                    onClick={() => {
                      if (isFilteredView) {
                        setSelectedGroupId('all');
                        setOpenGroups((prev) => ({ ...prev, [group.id]: true }));
                      } else {
                        toggleGroup(group.id);
                      }
                    }}
                  >
                    <div className="pg-state-header-left">
                      <span className="pg-state-index">
                        {String(group.number).padStart(2, '0')}
                      </span>
                      <div className="pg-state-title-wrap">
                        <h3>{group.state}</h3>
                        <span className="pg-state-counselling">{group.badge}</span>
                      </div>
                    </div>

                    <div className="pg-state-header-right">
                      <span className="pg-state-count-badge">
                        {group.items.length}{' '}
                        {group.items.length === 1 ? 'College' : 'Colleges'}
                      </span>
                      {!isFilteredView ? (
                        <span className="pg-state-chevron" aria-hidden="true">
                          +
                        </span>
                      ) : null}
                    </div>
                  </button>

                  {isOpen ? (
                    <div id={`pg-panel-${group.id}`} className="pg-state-body">
                      <ol className="pg-college-grid">
                        {group.items.map((college) => (
                          <li key={`${group.id}-${college.num}`} className="pg-college-card">
                            <div className="pg-college-card-top">
                              <div className="pg-college-crest" aria-hidden="true">
                                {college.monogram}
                              </div>
                              <div className="pg-college-badges">
                                <span className="pg-college-rank">
                                  #{String(college.num).padStart(2, '0')}
                                </span>
                                <span className="pg-college-degree-tag">MD / MS</span>
                              </div>
                            </div>

                            <h4 className="pg-college-card-title">{college.title}</h4>

                            <div className="pg-college-card-meta">
                              <span className="pg-college-city">
                                <span aria-hidden="true">&#128205;</span> {college.city}
                              </span>
                              <span className="pg-college-state-tag">{group.state}</span>
                            </div>

                            <div className="pg-college-card-footer">
                              <span className="pg-college-authority">{group.badge}</span>
                              <Link
                                to="/neet-pg#contact-section"
                                className="pg-college-enquire"
                                aria-label={`Enquire about ${college.rawName}`}
                              >
                                Cutoffs &amp; Seats &#8594;
                              </Link>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}

        {/* Fee & Seat Matrix Callout */}
        <div className="pg-colleges-note-bar">
          <div>
            <strong>Need Branch-Wise Fees, Stipend &amp; Bond Details?</strong>
            <p>
              The directory above is presented without fees &amp; package details. Connect with our
              PG counselling desk for latest MD/MS fee structures, stipends, and round-wise cutoffs.
            </p>
          </div>
          <Link to="/neet-pg#contact-section" className="btn btn-gold">
            Request Fee &amp; Seat Matrix &#8594;
          </Link>
        </div>
      </div>
    </section>
  );
}
