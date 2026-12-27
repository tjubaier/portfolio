import React, { useId, useState } from 'react';
import styles from './ContactForm.module.css';

const EMPTY = { name: '', email: '', message: '', website: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const id = useId();
  const [fields, setFields] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  function update(event) {
    const { name, value } = event.target;
    setFields(previous => ({ ...previous, [name]: value }));
    if (status === 'success') setStatus('idle');
  }

  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const clean = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.trim()]));
    if (!clean.name || !EMAIL.test(clean.email) || clean.message.length < 10) {
      setStatus('error');
      setError('Please enter your name, a valid email, and a message of at least 10 characters.');
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clean)
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setStatus('error');
        setError(result.error || 'Message delivery failed. Please try again.');
        return;
      }
      setFields(EMPTY);
      setStatus('success');
    } catch {
      setStatus('error');
      setError('Message delivery is unavailable right now. Please try again.');
    }
  }

  const mailto = 'mailto:tasnimjubaier@gmail.com?subject=' +
    encodeURIComponent('Portfolio message from ' + fields.name) + '&body=' +
    encodeURIComponent(fields.message + '\n\n' + fields.name + '\n' + fields.email);

  return <section className={styles.section} aria-labelledby={id + '-title'}>
    <div className={styles.intro}>
      <div className={styles.kicker}>GET IN TOUCH</div>
      <h2 id={id + '-title'}>Send me a message</h2>
      <p>Have a role, project, or question in mind? Leave a message and include your email so I can reply.</p>
      <a href="mailto:tasnimjubaier@gmail.com">Email me directly ↗</a>
    </div>
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={id + '-name'}>Your name</label>
          <input id={id + '-name'} name="name" autoComplete="name" value={fields.name} onChange={update} maxLength={100} required placeholder="Jane Smith" />
        </div>
        <div className={styles.field}>
          <label htmlFor={id + '-email'}>Email address</label>
          <input id={id + '-email'} name="email" type="email" autoComplete="email" value={fields.email} onChange={update} maxLength={254} required placeholder="jane@example.com" />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor={id + '-message'}>Message</label>
        <textarea id={id + '-message'} name="message" value={fields.message} onChange={update} minLength={10} maxLength={4000} rows={6} required placeholder="Tell me a little about what you have in mind…" />
      </div>
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={id + '-website'}>Website</label>
        <input id={id + '-website'} name="website" value={fields.website} onChange={update} tabIndex={-1} autoComplete="off" />
      </div>
      <div className={styles.actions}>
        <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span></button>
        {status === 'success' && <p className={styles.success} role="status">Your message was sent. Thank you!</p>}
      </div>
      {status === 'error' && <div className={styles.error} role="alert">
        <p>{error}</p>
        {fields.message && <a href={mailto}>Open in your email app ↗</a>}
      </div>}
    </form>
  </section>;
}
