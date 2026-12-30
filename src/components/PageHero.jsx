import { Link } from 'react-router-dom';
import { AnimatedCounter } from './AnimatedCounter';

/**
 * Shared two-column hero shell for inner pages (MBBS, NEET PG, About),
 * keeping the HomePage hero untouched while giving each page a tailored visual showcase.
 */
export function PageHero({
  variant = 'mbbs',
  breadcrumbLabel,
  badgeText,
  titleStart,
  titleHighlight,
  titleEnd = '',
  description,
  primaryAction,
  secondaryAction,
  quickLinks = [],
  stats = [],
  visual,
}) {
  return (
    <section className={`inner-hero inner-hero--${variant}`} id="home">
      <div className="inner-hero-backdrop" aria-hidden="true" />
      <div className="inner-hero-grid-bg" aria-hidden="true" />
      <div className="inner-hero-orbs" aria-hidden="true">
        <span className="inner-hero-orb inner-hero-orb-1" />
        <span className="inner-hero-orb inner-hero-orb-2" />
        <span className="inner-hero-orb inner-hero-orb-3" />
      </div>

      <div className="container">
        <div className={`inner-hero-layout${visual ? '' : ' inner-hero-layout--single'}`}>
          <div className="inner-hero-copy">
            <nav className="inner-hero-breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li aria-hidden="true" className="inner-hero-breadcrumb-sep">
                  /
                </li>
                <li aria-current="page">{breadcrumbLabel}</li>
              </ol>
            </nav>

            <div className="inner-hero-badge">
              <img
                src="/images/aspire-logo.png"
                alt=""
                className="inner-hero-badge-logo"
                aria-hidden="true"
              />
              <span>{badgeText}</span>
            </div>

            <h1 className="inner-hero-title">
              {titleStart}{' '}
              <span className="inner-hero-gradient-text">{titleHighlight}</span>
              {titleEnd ? ` ${titleEnd}` : ''}
            </h1>

            <p className="inner-hero-desc">{description}</p>

            <div className="inner-hero-actions">
              {primaryAction ? (
                <Link to={primaryAction.to} className="btn-v2 btn-v2-primary">
                  {primaryAction.icon}
                  {primaryAction.label}
                </Link>
              ) : null}

              {secondaryAction ? (
                <Link to={secondaryAction.to} className="btn-v2 btn-v2-outline">
                  {secondaryAction.icon}
                  {secondaryAction.label}
                </Link>
              ) : null}
            </div>

            {quickLinks.length > 0 ? (
              <div className="inner-hero-quicklinks" aria-label="On this page">
                <span className="inner-hero-quicklinks-label">Explore:</span>
                <div className="inner-hero-quicklinks-list">
                  {quickLinks.map((item) => (
                    <Link key={item.to} to={item.to} className="inner-hero-quicklink">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {visual ? <div className="inner-hero-visual-wrap">{visual}</div> : null}
        </div>

        {stats.length > 0 ? (
          <div className="inner-hero-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="inner-hero-stat">
                <span className="inner-hero-stat-num">
                  <AnimatedCounter
                    target={stat.target}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix}
                  />
                </span>
                <span className="inner-hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
