import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { budgetOptions, indianStates } from '../data/siteData';
import { AspireIcon } from './AspireIcon';

const initialValues = {
  name: '',
  phone: '',
  neetScore: '',
  budget: '',
  state: '',
  city: '',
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
        return trimmed === '' ? 'Please enter your NEET PG score or rank' : '';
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

export function EnquiryPopupModal() {
  const { pathname } = useLocation();
  const { enquiryRequest, closeEnquiryModal } = useEnquiryModal();
  const dialogRef = useRef(null);
  const firstInputRef = useRef(null);
  const fieldRefs = useRef({});

  const [programType, setProgramType] = useState(() =>
    pathname === '/neet-pg' || pathname === '/md-ms-admission' ? 'NEET PG' : 'MBBS'
  );
  const [values, setValues] = useState(initialValues);
  const [interacted, setInteracted] = useState({});
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  // Open on demand from any CTA / Navbar / Shortlist button
  useEffect(() => {
    if (!enquiryRequest.open) return;
    if (enquiryRequest.program === 'NEET PG' || enquiryRequest.program === 'MBBS') {
      setProgramType(enquiryRequest.program);
    }
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      firstInputRef.current?.focus();
    }
  }, [enquiryRequest]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) {
      return undefined;
    }

    let pressedOutside = false;
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const onPointerDown = (event) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event) && dialog.open) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.returnValue = '';
      dialog.close();
    }
    closeEnquiryModal();
  };

  const handleProgramSwitch = (nextProgram) => {
    setProgramType(nextProgram);
    if (errors.neetScore) {
      setErrors((prev) => ({
        ...prev,
        neetScore: validateField('neetScore', values.neetScore, nextProgram),
      }));
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value, programType),
      }));
    }
  };

  const handleSelectChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setInteracted((prev) => ({ ...prev, [name]: true }));
    if (errors[name] || interacted[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value, programType),
      }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!value.trim() && !interacted[name] && !errors[name]) {
      setInteracted((prev) => ({ ...prev, [name]: true }));
      return;
    }
    setInteracted((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value, programType),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const orderedFields = ['name', 'phone', 'neetScore', 'budget', 'state', 'city'];
    const nextErrors = {};
    let firstInvalid = null;

    for (const field of orderedFields) {
      const msg = validateField(field, values[field], programType);
      if (msg) {
        nextErrors[field] = msg;
        if (!firstInvalid) firstInvalid = field;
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

    if (firstInvalid) {
      setStatusMessage('Please fix the highlighted fields before submitting.');
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    const isPg = programType === 'NEET PG';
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
    closeDialog();
  };

  const isPg = programType === 'NEET PG';

  return (
    <dialog
      ref={dialogRef}
      id="welcomeEnquiryDialog"
      className="welcome-enquiry-dialog"
      aria-labelledby="welcome-enquiry-title"
      {...{ closedby: 'any' }}
    >
      <div className="welcome-dialog-shell">
        <div className="welcome-dialog-header">
          <div className="welcome-dialog-brand-row">
            <div className="welcome-dialog-logo">
              <img src="/images/aspire-logo.png" alt="Aspire Education Solution Logo" />
            </div>
            <div className="welcome-dialog-brand">
              <span className="welcome-dialog-badge">
                <span className="hero-v2-badge-dot" aria-hidden="true" />
                Free Admission Counselling
              </span>
              <h1 id="welcome-enquiry-title">Get Your Personalized College Shortlist</h1>
              <p>
                Talk to Aspire Education Solution&apos;s senior counsellors for MBBS &amp; NEET PG (MD/MS)
                admissions across India.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="welcome-dialog-close"
            aria-label="Close counselling popup"
            onClick={closeDialog}
          >
            &times;
          </button>
        </div>

        <div className="welcome-dialog-body">
          <div className="welcome-program-switch" role="group" aria-label="Select course">
            <button
              type="button"
              className={`welcome-program-btn${programType === 'MBBS' ? ' active' : ''}`}
              aria-pressed={programType === 'MBBS'}
              onClick={() => handleProgramSwitch('MBBS')}
            >
              MBBS (NEET UG)
            </button>
            <button
              type="button"
              className={`welcome-program-btn${programType === 'NEET PG' ? ' active' : ''}`}
              aria-pressed={programType === 'NEET PG'}
              onClick={() => handleProgramSwitch('NEET PG')}
            >
              NEET PG (MD / MS)
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="contact-form-row">
              <div className="form-group contact-form-group">
                <label htmlFor="popup-name" className="contact-form-label">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={(el) => {
                    firstInputRef.current = el;
                    fieldRefs.current.name = el;
                  }}
                  type="text"
                  id="popup-name"
                  name="name"
                  placeholder="Enter your name"
                  autoComplete="name"
                  autoFocus
                  required
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'popup-name-error' : undefined}
                  className={`contact-form-control${errors.name ? ' error' : ''}`}
                />
                {errors.name ? (
                  <span id="popup-name-error" className="form-error contact-form-error">
                    {errors.name}
                  </span>
                ) : null}
              </div>

              <div className="form-group contact-form-group">
                <label htmlFor="popup-phone" className="contact-form-label">
                  Mobile Number <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.phone = el;
                  }}
                  type="tel"
                  id="popup-phone"
                  name="phone"
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                  autoComplete="tel"
                  required
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.phone ? 'true' : 'false'}
                  aria-describedby={errors.phone ? 'popup-phone-error' : undefined}
                  className={`contact-form-control${errors.phone ? ' error' : ''}`}
                />
                {errors.phone ? (
                  <span id="popup-phone-error" className="form-error contact-form-error">
                    {errors.phone}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="contact-form-row">
              <div className="form-group contact-form-group">
                <label htmlFor="popup-neetScore" className="contact-form-label">
                  {isPg ? 'NEET PG Score / Rank' : 'NEET Score'} <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.neetScore = el;
                  }}
                  type={isPg ? 'text' : 'number'}
                  id="popup-neetScore"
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
                  aria-describedby={errors.neetScore ? 'popup-neetScore-error' : undefined}
                  className={`contact-form-control${errors.neetScore ? ' error' : ''}`}
                />
                {errors.neetScore ? (
                  <span id="popup-neetScore-error" className="form-error contact-form-error">
                    {errors.neetScore}
                  </span>
                ) : null}
              </div>

              <div className="form-group contact-form-group">
                <label htmlFor="popup-budget" className="contact-form-label">
                  Budget <span aria-hidden="true">*</span>
                </label>
                <select
                  ref={(el) => {
                    fieldRefs.current.budget = el;
                  }}
                  id="popup-budget"
                  name="budget"
                  required
                  value={values.budget}
                  onChange={handleSelectChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.budget ? 'true' : 'false'}
                  aria-describedby={errors.budget ? 'popup-budget-error' : undefined}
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
                  <span id="popup-budget-error" className="form-error contact-form-error">
                    {errors.budget}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="contact-form-row">
              <div className="form-group contact-form-group">
                <label htmlFor="popup-state" className="contact-form-label">
                  State <span aria-hidden="true">*</span>
                </label>
                <select
                  ref={(el) => {
                    fieldRefs.current.state = el;
                  }}
                  id="popup-state"
                  name="state"
                  autoComplete="address-level1"
                  required
                  value={values.state}
                  onChange={handleSelectChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.state ? 'true' : 'false'}
                  aria-describedby={errors.state ? 'popup-state-error' : undefined}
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
                  <span id="popup-state-error" className="form-error contact-form-error">
                    {errors.state}
                  </span>
                ) : null}
              </div>

              <div className="form-group contact-form-group">
                <label htmlFor="popup-city" className="contact-form-label">
                  City <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.city = el;
                  }}
                  type="text"
                  id="popup-city"
                  name="city"
                  placeholder="Enter your city"
                  autoComplete="address-level2"
                  required
                  value={values.city}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.city ? 'true' : 'false'}
                  aria-describedby={errors.city ? 'popup-city-error' : undefined}
                  className={`contact-form-control${errors.city ? ' error' : ''}`}
                />
                {errors.city ? (
                  <span id="popup-city-error" className="form-error contact-form-error">
                    {errors.city}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="welcome-dialog-actions">
              <button type="submit" className="btn btn-whatsapp contact-submit-btn">
                <AspireIcon name="message" size={17} /> Get Free Counselling on WhatsApp
              </button>
            </div>

            <p className="visually-hidden" role="status" aria-live="polite">
              {statusMessage}
            </p>
          </form>
        </div>
      </div>
    </dialog>
  );
}
