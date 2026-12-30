import { useRef, useState } from 'react';
import { AspireIcon } from './AspireIcon';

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

export function ContactSection({
  programType = 'MBBS',
  subtitle = 'Share a few quick details and our team will get back to you',
  formTitle = 'Quick Enquiry Form',
}) {
  const defaultCourse = programType === 'NEET PG' ? 'NEET PG (MD / MS)' : 'MBBS';
  const [values, setValues] = useState({ ...initialValues, course: defaultCourse });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const fieldRefs = useRef({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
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
    let firstInvalidField = null;

    for (const field of orderedFields) {
      const message = validateField(field, values[field]);
      if (message) {
        nextErrors[field] = message;
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    setErrors(nextErrors);

    if (firstInvalidField) {
      setStatusMessage('Please fix the highlighted fields before submitting.');
      fieldRefs.current[firstInvalidField]?.focus();
      return;
    }

    setSubmitted(true);
    setStatusMessage('Thank you! Your enquiry has been received.');
    setValues({ ...initialValues, course: defaultCourse });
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

            {submitted ? (
              <div className="enquiry-success-box" role="status">
                <span className="enquiry-success-icon" aria-hidden="true">
                  &#10004;
                </span>
                <div>
                  <strong>Enquiry Received!</strong>
                  <p>Thank you for reaching out. Our counselling team will connect with you shortly.</p>
                </div>
              </div>
            ) : null}

            <form
              id="contactForm"
              aria-labelledby="contact-form-heading"
              onSubmit={handleSubmit}
              noValidate
            >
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

              <div className="form-group contact-form-group">
                <label htmlFor="course" className="contact-form-label">
                  Course / Program <span aria-hidden="true">*</span>
                </label>
                <select
                  ref={(el) => {
                    fieldRefs.current.course = el;
                  }}
                  id="course"
                  name="course"
                  required
                  value={values.course}
                  onChange={handleChange}
                  aria-invalid={errors.course ? 'true' : 'false'}
                  className={`contact-form-control${errors.course ? ' error' : ''}`}
                >
                  {COURSE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.course ? (
                  <span className="form-error contact-form-error">{errors.course}</span>
                ) : null}
              </div>

              <div className="contact-submit-wrap">
                <button type="submit" className="btn btn-primary contact-submit-btn">
                  Submit Enquiry &rarr;
                </button>
              </div>

              <p className="visually-hidden" role="status" aria-live="polite">
                {statusMessage}
              </p>
            </form>
          </div>

          <div className="reveal-right contact-offices-col">
            <h3 className="contact-offices-heading">
              <AspireIcon name="building" size={19} /> Our Offices
            </h3>

            <div className="contact-office-head-card">
              <div className="contact-office-badge">HEAD OFFICE</div>
              <div className="contact-office-head-inner">
                <div className="contact-office-icon" aria-hidden="true">
                  <AspireIcon name="pin" size={20} />
                </div>
                <div>
                  <h4 className="contact-office-head-title">Delhi Office (Head Office)</h4>
                  <p className="contact-office-head-text">
                    Gate No-5, Metro Station, A- 1504, 15th Floor Statesman House Barakhamba Road,
                    Connaught place, Barakhamba, New Delhi, Delhi 110001
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-office-icon" aria-hidden="true">
                <AspireIcon name="pin" size={20} />
              </div>
              <div>
                <h4 className="contact-info-title">Lucknow Office</h4>
                <p className="contact-info-text">
                  2nd Floor, 203 A, Felix Sq Rd, Sushant Golf City, Muzaffar Nagar Ghusval,
                  Lucknow, Uttar Pradesh 226030
                </p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-office-icon" aria-hidden="true">
                <AspireIcon name="mail" size={20} />
              </div>
              <div>
                <h4 className="contact-info-title">Email Us</h4>
                <p className="contact-info-text">info@aspireeducationsolution.in</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
