import { useState } from 'react';
import { EMAIL } from '../../content/site.js';
import { mailto } from '../../lib/route.js';
import { Section, ContactCta, ContactWays } from './Sections.jsx';

/**
 * Contact section: call to action, other ways to reach me, and a short form.
 * The form does not send anything itself: it opens the visitor's email app with the message filled in.
 */
export default function HireForm({ t }) {
  const f = t.form;
  const [form, setForm] = useState({ name: '', reach: '', message: '' });
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);
  const set = (key) => (e) => { setForm({ ...form, [key]: e.target.value }); if (errors[key]) setErrors({ ...errors, [key]: undefined }); };
  const submit = (e) => {
    e.preventDefault();
    const next = Object.fromEntries(Object.keys(form).filter((k) => !form[k].trim()).map((k) => [k, f.errors[k]]));
    setErrors(next);
    if (Object.keys(next).length) { document.getElementById(`cf-${Object.keys(next)[0]}`)?.focus(); return; }
    window.location.href = mailto(EMAIL, `${f.subject}: ${form.name}`, `${form.message}\n\n${form.name}\n${form.reach}`);
    setOpened(true);
  };
  const field = (key, props) => (
    <label htmlFor={`cf-${key}`}>{f[key]}
      {props.rows
        ? <textarea id={`cf-${key}`} name={key} value={form[key]} onChange={set(key)} aria-invalid={errors[key] ? 'true' : undefined} aria-describedby={errors[key] ? `cf-${key}-error` : undefined} {...props} />
        : <input id={`cf-${key}`} name={key} value={form[key]} onChange={set(key)} aria-invalid={errors[key] ? 'true' : undefined} aria-describedby={errors[key] ? `cf-${key}-error` : undefined} {...props} />}
      {errors[key] && <span id={`cf-${key}-error`} className="field-error">{errors[key]}</span>}
    </label>
  );
  return (
    <Section id="contact" className="contact">
      <ContactCta t={t} />
      <div className="contact-grid">
        <ContactWays t={t} />
        <form id="contact-form" className="contact-form reveal" onSubmit={submit} noValidate>
          <h3>{f.title}</h3>
          <div className="form-row">
            {field('name', { autoComplete: 'name' })}
            {field('reach', { autoComplete: 'email' })}
          </div>
          {field('message', { rows: 4 })}
          <button className="btn" type="submit">{f.send}</button>
          <p className="form-note">{f.note}</p>
          {opened && <p className="form-status" role="status">{f.opened} <a href={`mailto:${EMAIL}`}><bdi>{EMAIL}</bdi></a></p>}
        </form>
      </div>
    </Section>
  );
}
