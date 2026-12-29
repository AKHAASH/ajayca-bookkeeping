import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import { BOOKING_URL } from '../components/CtaBand';

const encode = (data) =>
  Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');

const TOOL_MAP = {
  checklist: 'Free EBITDA Red Flag Checklist',
  bridge: 'Free EBITDA to Buyer Cash Bridge',
};

export default function Contact() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const rParam = searchParams.get('r');
  const prefilledService = (rParam && TOOL_MAP[rParam]) || '';
  const prefilledStage = prefilledService ? 'Just want the free tool' : '';

  usePageMeta({
    title: 'Request a Quality of Earnings quote | Ajay Bookkeeping & Advisory LLC',
    description:
      'Tell us about your deal and get a written Quality of Earnings scope, timeline and fixed-fee quote, usually within one business day.',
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
      role: form.role.value,
      stage: form.stage.value,
      ebitda: form.ebitda.value,
      service: form.service.value,
      system: form.system.value,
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
      setError('Could not send request right now. Please email AJ@ajaybookkeeping.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">Request a quote</span>
          <h1>Tell us about the deal.</h1>
          <p className="lead">
            Three minutes. You&apos;ll get a written scope, timeline and fixed fee by email, usually
            within one business day.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div className="formcard">
            <form
              key={rParam || 'default'}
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
                <label htmlFor="company">Your company</label>
                <input id="company" name="company" autoComplete="organization" />
              </div>
              <div>
                <label htmlFor="role">You are a</label>
                <select id="role" name="role" required defaultValue="">
                  <option value="">Choose one</option>
                  <option>Buyer / search funder</option>
                  <option>Independent sponsor or fund</option>
                  <option>Business owner (selling)</option>
                  <option>Business broker</option>
                  <option>M&amp;A lawyer</option>
                  <option>Lender</option>
                  <option>CPA / accountant</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="stage">Deal stage</label>
                <select id="stage" name="stage" defaultValue={prefilledStage}>
                  <option value="">Choose one</option>
                  <option>Looking at a deal</option>
                  <option>LOI signed</option>
                  <option>In diligence</option>
                  <option>Preparing to sell</option>
                  <option>Just want the free tool</option>
                </select>
              </div>
              <div>
                <label htmlFor="ebitda">Approximate EBITDA of the business</label>
                <select id="ebitda" name="ebitda" defaultValue="">
                  <option value="">Choose one</option>
                  <option>Under $300K</option>
                  <option>$300K to $1M</option>
                  <option>$1M to $3M</option>
                  <option>Over $3M</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <div>
                <label htmlFor="service">What do you need?</label>
                <select id="service" name="service" defaultValue={prefilledService}>
                  <option value="">Choose one</option>
                  <option>QoE Readiness Check</option>
                  <option>Core QoE</option>
                  <option>QoE Plus</option>
                  <option>Sell-side readiness</option>
                  <option>Fund accounting / investor reporting</option>
                  <option>Free EBITDA Red Flag Checklist</option>
                  <option>Free EBITDA to Buyer Cash Bridge</option>
                  <option>Not sure, please advise</option>
                </select>
              </div>
              <div>
                <label htmlFor="system">Accounting system</label>
                <select id="system" name="system" defaultValue="">
                  <option value="">Choose one</option>
                  <option>QuickBooks Online</option>
                  <option>QuickBooks Desktop</option>
                  <option>Xero</option>
                  <option>Spreadsheets</option>
                  <option>Other / not sure</option>
                </select>
              </div>
              <div className="full">
                <label htmlFor="message">Anything else we should know?</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Industry, deal timing, what worries you about the numbers…"
                />
              </div>
              {error && (
                <p className="full small" role="alert" style={{ color: 'var(--red)', margin: 0 }}>
                  {error}
                </p>
              )}
              <div className="full">
                <button className="btn dark" type="submit" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send request →'}
                </button>
              </div>
            </form>
          </div>

          <div className="side">
            <h3>What happens next</h3>
            <ul className="tick">
              <li>A written reply, usually within one business day</li>
              <li>A fixed-fee quote and engagement letter if it&apos;s a fit</li>
              <li>Nothing to pay before you sign</li>
            </ul>
            <p style={{ marginTop: 20 }} className="muted">
              Prefer to talk first?
            </p>
            <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a 15-minute call
            </a>
            <p style={{ marginTop: 22 }} className="small muted">
              Or email <a href="mailto:AJ@ajaybookkeeping.com">AJ@ajaybookkeeping.com</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
