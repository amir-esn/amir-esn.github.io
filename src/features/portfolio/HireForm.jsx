import { useState } from 'react';
import { EMAIL, TELEGRAM, services } from '../../content/site.js';
import { mailto } from '../../lib/route.js';

export default function HireForm({ t, lang }) {
  const topics = [...services.map((s) => [s.id, s[lang][0]]), ['consultation', t.consultCta]];
  const [form, setForm] = useState({ name: '', topic: topics[0][0], message: '' });
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const topic = topics.find(([id]) => id === form.topic)[1];
    window.location.href = mailto(EMAIL, topic, `${form.message}\n\n${form.name}`);
  };
  return (
    <section id="hire" className="section hire" aria-labelledby="hire-h">
      <h2 id="hire-h">{t.sections.hire}</h2>
      <div className="hire-grid">
        <div>
          <h3>{t.howTitle}</h3>
          <ol className="steps">{t.hireSteps.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ol>
        </div>
        <form className="panel form" onSubmit={submit}>
          <label>{t.form.name}<input name="name" required autoComplete="name" value={form.name} onChange={set('name')} /></label>
          <label>{t.form.topic}
            <select name="topic" value={form.topic} onChange={set('topic')}>
              {topics.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
          <label>{t.form.message}<textarea name="message" required rows="5" value={form.message} onChange={set('message')} /></label>
          <button className="btn" type="submit">{t.form.send}</button>
          <p className="muted small">{t.form.note}</p>
          <p className="direct small">{t.form.direct} <a href={`mailto:${EMAIL}`}><bdi>{EMAIL}</bdi></a> <span aria-hidden="true">·</span> <a href={TELEGRAM.url}>Telegram <bdi>{TELEGRAM.handle}</bdi></a></p>
        </form>
      </div>
    </section>
  );
}
