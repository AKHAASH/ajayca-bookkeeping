import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import { BOOKING_URL } from '../components/CtaBand';
import { CalendarIcon, MailIcon } from '../components/Icons';

const encode = (data) =>
  Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');

export default function Contact() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  usePageMeta({
    title: 'Book a free 15-minute call | Ajay',
    description:
      'Book a free 15-minute call to see your cash runway in three scenarios and the first things worth checking in your SaaS books.',
    path: '/contact',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const form = e.target;
    const data = {
      'form-name': 'contact',
      'bot-field': form['bot-field'].value,
      name: form.name.value,
      email: form.email.value,
      company: form.company.value,
      arr: form.arr.value,
      billing: form.billing.value,
      message: form.message.value,
    };

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(data),
      });

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      navigate('/thanks');
    } catch {
      setError('Could not send message right now. Please email AJ@ajaybookkeeping.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Contact</span>
          <h1>Book your free call</h1>
          <p>15 minutes on Google Meet. Bring your cash balance, monthly burn and ARR.</p>
        </div>
      </section>

      <section>
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <div className="card big" style={{ marginBottom: 18 }}>
              <span className="ico">
                <CalendarIcon />
              </span>
              <h3>Pick a time</h3>
              <p>Choose a slot that suits you. You&apos;ll get a Google Meet link by email.</p>
              <p style={{ marginTop: 16 }}>
                <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  Schedule on Google Calendar
                </a>
              </p>
            </div>
            <div className="card big">
              <span className="ico">
                <MailIcon />
              </span>
              <h3>Prefer email?</h3>
              <p>
                <a href="mailto:AJ@ajaybookkeeping.com">AJ@ajaybookkeeping.com</a>
              </p>
            </div>
          </div>

          <div className="card big">
            <h3>Send a quick note</h3>
            <form
              className="contact"
              name="contact"
              method="POST"
              action="/thanks"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="form-name" value="contact" />
              <p hidden>
                <label>
                  Don&apos;t fill this out: <input name="bot-field" />
                </label>
              </p>
              <div>
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" required autoComplete="name" />
              </div>
              <div>
                <label htmlFor="email">Your email</label>
                <input id="email" name="email" type="email" required autoComplete="email" />
              </div>
              <div>
                <label htmlFor="company">Company</label>
                <input id="company" name="company" autoComplete="organization" />
              </div>
              <div>
                <label htmlFor="arr">Approx. ARR</label>
                <select id="arr" name="arr" defaultValue="$500K–$1M">
                  <option>Under $500K</option>
                  <option>$500K&ndash;$1M</option>
                  <option>$1M&ndash;$3M</option>
                  <option>$3M&ndash;$5M</option>
                  <option>Over $5M</option>
                </select>
              </div>
              <div>
                <label htmlFor="billing">Billing tool</label>
                <select id="billing" name="billing" defaultValue="Stripe">
                  <option>Stripe</option>
                  <option>Chargebee</option>
                  <option>Paddle</option>
                  <option>Other / not sure</option>
                </select>
              </div>
              <div>
                <label htmlFor="message">What would you like help with?</label>
                <textarea id="message" name="message" rows="4" />
              </div>
              {error && (
                <p className="note" role="alert" style={{ margin: 0 }}>
                  {error}
                </p>
              )}
              <button className="btn" type="submit" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
