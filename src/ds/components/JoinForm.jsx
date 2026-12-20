import React from "react";
import { useEffect, useState } from 'react';

const INTERESTS = [
  'Web Development',
  'Data Structures & Algorithms',
  'AI & Machine Learning',
  'App Development',
  'Cloud & DevOps',
  'UI/UX Design',
  'Competitive Programming',
  'Content & Writing',
  'Design & Branding',
  'Events & Logistics',
  // Event types (pre-filled when user clicks "Register interest" on a card)
  'Coding Contests',
  'Workshops',
  'Project Building',
  'Hackathons',
  'Technical Sessions',
];

const EXPERIENCE = ['No experience yet', 'Just started', 'Comfortable', 'Experienced'];

const EMPTY = {
  name: '',
  email: '',
  year: '',
  branch: '',
  interests: [],
  skills: '',
  experience: '',
  motivation: '',
};

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!form.year.trim()) errors.year = 'Please select your year of study.';
  if (!form.branch.trim()) errors.branch = 'Please enter your branch.';
  if (form.interests.length === 0) errors.interests = 'Pick at least one area of interest.';
  if (!form.experience) errors.experience = 'Please pick your experience level.';
  if (form.motivation.trim().length < 20)
    errors.motivation = 'Tell us a little more — at least 20 characters.';
  return errors;
}

export default function JoinForm({ onToast }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Listen for prefill events from the Opportunities section
  useEffect(() => {
    const applyPrefill = () => {
      try {
        const prefill = sessionStorage.getItem('gfg-prefill-interest');
        if (prefill) {
          setForm((f) => ({
            ...f,
            interests: [...new Set([...f.interests, prefill])],
          }));
          sessionStorage.removeItem('gfg-prefill-interest');
          onToast?.(`Pre-selected "${prefill}" for you.`, 'success');
        }
      } catch {
        /* ignore */
      }
    };
    applyPrefill();
    window.addEventListener('gfg-prefill', applyPrefill);
    return () => window.removeEventListener('gfg-prefill', applyPrefill);
  }, [onToast]);

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggleInterest = (item) => {
    setForm((f) => {
      const has = f.interests.includes(item);
      return {
        ...f,
        interests: has ? f.interests.filter((x) => x !== item) : [...f.interests, item],
      };
    });
    setErrors((e) => ({ ...e, interests: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      onToast?.('Please fix the highlighted fields.', 'error');
      return;
    }
    setSubmitted(true);
    navigator.clipboard?.writeText(summary).then(() => setCopied(true)).catch(() => setCopied(false));
  };

  const summary = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Year: ${form.year}`,
    `Branch: ${form.branch}`,
    `Interests: ${form.interests.join(', ')}`,
    `Skills: ${form.skills || '—'}`,
    `Experience: ${form.experience}`,
    `Motivation: ${form.motivation}`,
  ].join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      onToast?.('Registration details copied to clipboard.', 'success');
    } catch {
      onToast?.('Clipboard unavailable — select and copy the text manually.', 'error');
    }
  };

  return (
    <section id="join" className="section">
      <div className="container container--narrow">
        <header className="section-head">
          <p className="eyebrow">Join the chapter</p>
          <h2 className="section-title">Become part of the community</h2>
          <p className="lede">
            Fill in your details. This form is a frontend demo — nothing is sent anywhere. Once
            validated you can copy your details and send them to the chapter team through whatever
            channel they publish.
          </p>
        </header>

        <div className="notice">
          <strong>Frontend demo.</strong> There is no backend connected to this form. To connect one,
          post the form payload to your API endpoint inside the <code>submit</code> handler.
        </div>

        {submitted ? (
          <div className="join-success">
            <h3>Your details look good ✓</h3>
            <p className="card__text">
              {copied ? "The details below have been copied to your clipboard. " : "Copy the details below. "}Send them to the chapter team. Nothing has been transmitted by this page.
            </p>
            <pre className="copybox">{summary}</pre>
            <div className="join-success__actions">
              <button type="button" className="btn btn--primary" onClick={copy}>
                Copy registration details
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setSubmitted(false);
                  setForm(EMPTY);
                }}
              >
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <div className="form__row">
              <label className="field">
                <span>Full name *</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  autoComplete="name"
                />
                {errors.name && (
                  <span className="field__error" id="err-name">
                    {errors.name}
                  </span>
                )}
              </label>

              <label className="field">
                <span>Email *</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                  autoComplete="email"
                />
                {errors.email && (
                  <span className="field__error" id="err-email">
                    {errors.email}
                  </span>
                )}
              </label>
            </div>

            <div className="form__row">
              <label className="field">
                <span>Year of study *</span>
                <select
                  value={form.year}
                  onChange={(e) => set('year', e.target.value)}
                  aria-invalid={Boolean(errors.year)}
                >
                  <option value="">Select…</option>
                  <option>1st year</option>
                  <option>2nd year</option>
                  <option>3rd year</option>
                  <option>4th year</option>
                  <option>Postgraduate</option>
                </select>
                {errors.year && <span className="field__error">{errors.year}</span>}
              </label>

              <label className="field">
                <span>Branch *</span>
                <input
                  type="text"
                  value={form.branch}
                  onChange={(e) => set('branch', e.target.value)}
                  aria-invalid={Boolean(errors.branch)}
                  placeholder="e.g. CSE"
                />
                {errors.branch && <span className="field__error">{errors.branch}</span>}
              </label>
            </div>

            <fieldset className="field field--fieldset">
              <legend>Areas of interest *</legend>
              <div className="chips">
                {INTERESTS.map((item) => {
                  const on = form.interests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      className={`chip ${on ? 'is-on' : ''}`}
                      onClick={() => toggleInterest(item)}
                      aria-pressed={on}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
              {errors.interests && <span className="field__error">{errors.interests}</span>}
            </fieldset>

            <label className="field">
              <span>Skills (optional)</span>
              <input
                type="text"
                value={form.skills}
                onChange={(e) => set('skills', e.target.value)}
                placeholder="e.g. JavaScript, Python, Figma"
              />
            </label>

            <fieldset className="field field--fieldset">
              <legend>Experience level *</legend>
              <div className="chips">
                {EXPERIENCE.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`chip ${form.experience === item ? 'is-on' : ''}`}
                    onClick={() => set('experience', item)}
                    aria-pressed={form.experience === item}
                  >
                    {item}
                  </button>
                ))}
              </div>
              {errors.experience && <span className="field__error">{errors.experience}</span>}
            </fieldset>

            <label className="field">
              <span>Why do you want to join? *</span>
              <textarea
                rows={4}
                value={form.motivation}
                onChange={(e) => set('motivation', e.target.value)}
                aria-invalid={Boolean(errors.motivation)}
                placeholder="What are you hoping to learn or build?"
              />
              {errors.motivation && <span className="field__error">{errors.motivation}</span>}
            </label>

            <button type="submit" className="btn btn--primary btn--lg">
              Validate my details
            </button>
          </form>
        )}

        <div className="contact">
          <h3>Contact</h3>
          <p className="card__text">
            Official chapter contact details have not been supplied. Add the chapter email, social
            links and campus location here once they are confirmed.
          </p>
          <ul className="contact__list">
            <li>
              <span className="k">Email</span>
              <span className="v">Not published yet</span>
            </li>
            <li>
              <span className="k">Campus</span>
              <span className="v">VIT-AP University</span>
            </li>
            <li>
              <span className="k">Social</span>
              <span className="v">See footer</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}