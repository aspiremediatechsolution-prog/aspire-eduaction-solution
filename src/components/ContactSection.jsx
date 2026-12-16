import { useRef, useState } from 'react';
import { budgetOptions, gmbProfileUrl, indianStates } from '../data/siteData';

const initialValues = {
  name: '',
  phone: '',
  neetScore: '',
  budget: '',
  state: '',
  city: '',
};

const initialInteracted = {
  name: false,
  phone: false,
  neetScore: false,
  budget: false,
  state: false,
  city: false,
};

function validateField(field, value, programType) {
  const trimmed = String(value).trim();
  switch (field) {
    case 'name':
      return trimmed.length < 2 ? 'Please enter a valid name' : '';
    case 'phone':
      return !/^[0-9]{10}$/.test(trimmed) ? 'Enter valid 10-digit number' : '';
    case 'neetScore': {
      if (programType === 'NEET PG') {
        if (trimmed === '') return 'Please enter your NEET PG score or rank';
        return '';
      }
      if (trimmed === '') return 'Please enter valid NEET score (0-720)';
      const score = Number(trimmed);
      if (Number.isNaN(score) || score < 0 || score > 720) {
        return 'Please enter valid NEET score (0-720)';
      }
      return '';
    }
    case 'budget':
      return !trimmed ? 'Please select budget' : '';
    case 'state':
      return !trimmed ? 'Please select state' : '';
    case 'city':
      return trimmed.length < 2 ? 'Please enter your city' : '';
    default:
      return '';
  }
}

export function ContactSection({
  programType = 'MBBS',
  subtitle = 'Reach out for free counselling and admission guidance',
  formTitle = 'Send Us a Message',
}) {
  const [values, setValues] = useState(initialValues);
  const [interacted, setInteracted] = useState(initialInteracted);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const fieldRefs = useRef({});

  const isPg = programType === 'NEET PG';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      const nextErr = validateField(name, value, programType);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleSelectChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setInteracted((prev) => ({ ...prev, [name]: true }));
    if (errors[name] || interacted[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value, programType) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!value.trim() && !interacted[name] && !errors[name]) {
      setInteracted((prev) => ({ ...prev, [name]: true }));
      return;
    }
    setInteracted((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value, programType) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const orderedFields = ['name', 'phone', 'neetScore', 'budget', 'state', 'city'];
    const nextErrors = {};
    let firstInvalidField = null;

    for (const field of orderedFields) {
      const message = validateField(field, values[field], programType);
      if (message) {
        nextErrors[field] = message;
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    setErrors(nextErrors);
    setInteracted({
      name: true,
      phone: true,
      neetScore: true,
      budget: true,
      state: true,
      city: true,
    });

    if (firstInvalidField) {
      setStatusMessage('Please fix the highlighted fields in the contact form.');
      fieldRefs.current[firstInvalidField]?.focus();
      return;
    }

    const heading = isPg ? '*NEET PG Admission Enquiry*' : '*MBBS Admission Enquiry*';
    const scoreLabel = isPg ? '*NEET PG Score / Rank:* ' : '*NEET Score:* ';
    const closingLine = isPg
      ? 'Please guide me for NEET PG (MD/MS/DNB) admission.'
      : 'Please guide me for MBBS admission.';

    const msg =
      heading +
      '%0A%0A' +
      '*Name:* ' +
      encodeURIComponent(values.name.trim()) +
      '%0A' +
      '*Mobile:* ' +
      encodeURIComponent(values.phone.trim()) +
      '%0A' +
      scoreLabel +
      encodeURIComponent(values.neetScore.trim()) +
      '%0A' +
      '*Budget:* ' +
      encodeURIComponent(values.budget) +
      '%0A' +
      '*State:* ' +
      encodeURIComponent(values.state) +
      '%0A' +
      '*City:* ' +
      encodeURIComponent(values.city.trim()) +
      '%0A%0A' +
      encodeURIComponent(closingLine);

    setStatusMessage('Opening WhatsApp with your admission enquiry.');
    window.open(`https://wa.me/919115030555?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="section" id="contact-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">Get In Touch</span>
          <h2>
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p>{subtitle}</p>
        </div>

        <div className="about-grid contact-grid">
          <div className="reveal-left contact-form-card">
            <h3 id="contact-form-heading" className="contact-form-title">
              {formTitle}
            </h3>

            <form
              id="contactForm"
              aria-labelledby="contact-form-heading"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="contact-form-row">
                <div className="form-group contact-form-group">
                  <label htmlFor="name" className="contact-form-label">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.name = el;
                    }}
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`contact-form-control${errors.name ? ' error' : ''}`}
                  />
                  {errors.name ? (
                    <span id="name-error" className="form-error contact-form-error">
                      {errors.name}
                    </span>
                  ) : null}
                </div>

                <div className="form-group contact-form-group">
                  <label htmlFor="phone" className="contact-form-label">
                    Mobile Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.phone = el;
                    }}
                    type="tel"
                    id="phone"
                    name="phone"
                    inputMode="numeric"
                    placeholder="10-digit mobile number"
                    autoComplete="tel"
                    required
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.phone ? 'true' : 'false'}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={`contact-form-control${errors.phone ? ' error' : ''}`}
                  />
                  {errors.phone ? (
                    <span id="phone-error" className="form-error contact-form-error">
                      {errors.phone}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="contact-form-row">
                <div className="form-group contact-form-group">
                  <label htmlFor="neetScore" className="contact-form-label">
                    {isPg ? 'NEET PG Score / Rank' : 'NEET Score'}{' '}
                    <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.neetScore = el;
                    }}
                    type={isPg ? 'text' : 'number'}
                    id="neetScore"
                    name="neetScore"
                    inputMode={isPg ? 'text' : 'numeric'}
                    placeholder={isPg ? 'e.g. 520 or Rank 14500' : 'e.g. 550'}
                    min={isPg ? undefined : '0'}
                    max={isPg ? undefined : '720'}
                    required
                    value={values.neetScore}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.neetScore ? 'true' : 'false'}
                    aria-describedby={errors.neetScore ? 'neetScore-error' : undefined}
                    className={`contact-form-control${errors.neetScore ? ' error' : ''}`}
                  />
                  {errors.neetScore ? (
                    <span id="neetScore-error" className="form-error contact-form-error">
                      {errors.neetScore}
                    </span>
                  ) : null}
                </div>

                <div className="form-group contact-form-group">
                  <label htmlFor="budget" className="contact-form-label">
                    Budget <span aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={(el) => {
                      fieldRefs.current.budget = el;
                    }}
                    id="budget"
                    name="budget"
                    required
                    value={values.budget}
                    onChange={handleSelectChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.budget ? 'true' : 'false'}
                    aria-describedby={errors.budget ? 'budget-error' : undefined}
                    className={`contact-form-control${errors.budget ? ' error' : ''}`}
                  >
                    <option value="">Select Budget</option>
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.budget ? (
                    <span id="budget-error" className="form-error contact-form-error">
                      {errors.budget}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="contact-form-row">
                <div className="form-group contact-form-group">
                  <label htmlFor="state" className="contact-form-label">
                    State <span aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={(el) => {
                      fieldRefs.current.state = el;
                    }}
                    id="state"
                    name="state"
                    autoComplete="address-level1"
                    required
                    value={values.state}
                    onChange={handleSelectChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.state ? 'true' : 'false'}
                    aria-describedby={errors.state ? 'state-error' : undefined}
                    className={`contact-form-control${errors.state ? ' error' : ''}`}
                  >
                    <option value="">Select State</option>
                    {indianStates.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  {errors.state ? (
                    <span id="state-error" className="form-error contact-form-error">
                      {errors.state}
                    </span>
                  ) : null}
                </div>

                <div className="form-group contact-form-group">
                  <label htmlFor="city" className="contact-form-label">
                    City <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.city = el;
                    }}
                    type="text"
                    id="city"
                    name="city"
                    placeholder="Enter your city"
                    autoComplete="address-level2"
                    required
                    value={values.city}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.city ? 'true' : 'false'}
                    aria-describedby={errors.city ? 'city-error' : undefined}
                    className={`contact-form-control${errors.city ? ' error' : ''}`}
                  />
                  {errors.city ? (
                    <span id="city-error" className="form-error contact-form-error">
                      {errors.city}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="contact-submit-wrap">
                <button
                  type="submit"
                  id="whatsappSubmit"
                  className="btn btn-whatsapp contact-submit-btn"
                >
                  <span aria-hidden="true">&#128172;</span> Send on WhatsApp
                </button>
              </div>

              <p className="visually-hidden" role="status" aria-live="polite">
                {statusMessage}
              </p>
            </form>
          </div>

          <div className="reveal-right contact-offices-col">
            <h3 className="contact-offices-heading">
              <span aria-hidden="true">&#127968;</span> Our Offices
            </h3>

            <div className="contact-office-head-card">
              <div className="contact-office-badge">HEAD OFFICE</div>
              <div className="contact-office-head-inner">
                <div className="contact-office-icon" aria-hidden="true">
                  &#128205;
                </div>
                <div>
                  <h4 className="contact-office-head-title">Mumbai (Head Office)</h4>
                  <p className="contact-office-head-text">
                    Unit No. 30, The Great Eastern Galleria, Sector 4, Nerul, Navi Mumbai &ndash;
                    400706
                  </p>
                  <a
                    href={gmbProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-office-gmb-link"
                  >
                    Open in Google Maps &amp; Reviews &#8599;
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-office-icon" aria-hidden="true">
                &#128222;
              </div>
              <div>
                <h4 className="contact-info-title">Call Us</h4>
                <p className="contact-info-text">+91 91150 30555</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-office-icon" aria-hidden="true">
                &#9993;
              </div>
              <div>
                <h4 className="contact-info-title">Email Us</h4>
                <p className="contact-info-text">info@careertripod.in</p>
              </div>
            </div>

            <a
              href={gmbProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-link-card"
            >
              <div className="contact-office-icon" aria-hidden="true">
                &#9733;
              </div>
              <div>
                <h4 className="contact-info-title">Google Business Profile</h4>
                <p className="contact-info-text">
                  View verified reviews, photos &amp; directions &#8599;
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
