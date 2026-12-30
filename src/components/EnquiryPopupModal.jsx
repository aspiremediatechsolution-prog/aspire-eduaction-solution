import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useEnquiryModal } from '../context/EnquiryModalContext';

const COURSE_OPTIONS = ['MBBS', 'NEET PG (MD / MS)', 'B.Tech', 'MBA / PGDM'];

const initialValues = {
  name: '',
  phone: '',
  course: 'MBBS',
};

function validateField(field, value) {
  const trimmed = String(value).trim();
  switch (field) {
    case 'name':
      return trimmed.length < 2 ? 'Please enter your name' : '';
    case 'phone':
      return !/^[0-9]{10}$/.test(trimmed) ? 'Enter a valid 10-digit number' : '';
    case 'course':
      return !trimmed ? 'Please select a course' : '';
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

  const defaultCourse =
    pathname === '/neet-pg' || pathname === '/md-ms-admission' ? 'NEET PG (MD / MS)' : 'MBBS';

  const [values, setValues] = useState({ ...initialValues, course: defaultCourse });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (!enquiryRequest.open) return;
    setSubmitted(false);
    setErrors({});
    if (enquiryRequest.program === 'NEET PG') {
      setValues((prev) => ({ ...prev, course: 'NEET PG (MD / MS)' }));
    } else if (enquiryRequest.program === 'MBBS') {
      setValues((prev) => ({ ...prev, course: 'MBBS' }));
    }

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      firstInputRef.current?.focus();
    }
  }, [enquiryRequest]);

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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!value.trim() && !errors[name]) return;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const orderedFields = ['name', 'phone', 'course'];
    const nextErrors = {};
    let firstInvalid = null;

    for (const field of orderedFields) {
      const msg = validateField(field, values[field]);
      if (msg) {
        nextErrors[field] = msg;
        if (!firstInvalid) firstInvalid = field;
      }
    }

    setErrors(nextErrors);

    if (firstInvalid) {
      setStatusMessage('Please fix the highlighted fields before submitting.');
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    setSubmitted(true);
    setStatusMessage('Thank you! Your enquiry has been submitted.');
    setValues({ ...initialValues, course: defaultCourse });
  };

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
                Free Counselling
              </span>
              <h1 id="welcome-enquiry-title">Quick Enquiry Form</h1>
              <p>Just enter your name, mobile number, and preferred course.</p>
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
          {submitted ? (
            <div className="enquiry-success-box" role="status">
              <span className="enquiry-success-icon" aria-hidden="true">
                &#10004;
              </span>
              <div>
                <strong>Enquiry Submitted!</strong>
                <p>Thank you. Our counselling team will connect with you shortly.</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ marginTop: '12px' }}
                  onClick={closeDialog}
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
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

              <div className="form-group contact-form-group">
                <label htmlFor="popup-course" className="contact-form-label">
                  Course / Program <span aria-hidden="true">*</span>
                </label>
                <select
                  ref={(el) => {
                    fieldRefs.current.course = el;
                  }}
                  id="popup-course"
                  name="course"
                  required
                  value={values.course}
                  onChange={handleChange}
                  className="contact-form-control"
                >
                  {COURSE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="welcome-dialog-actions">
                <button type="submit" className="btn btn-primary contact-submit-btn">
                  Submit Enquiry &rarr;
                </button>
              </div>

              <p className="visually-hidden" role="status" aria-live="polite">
                {statusMessage}
              </p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
