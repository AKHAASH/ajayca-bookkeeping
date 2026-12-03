import React from 'react';
import usePageMeta from '../hooks/usePageMeta';
import { BOOKING_URL } from '../components/CtaBand';
import { CalendarIcon } from '../components/Icons';

export default function Thanks() {
  usePageMeta({
    title: 'Thank you | Ajay',
    description: 'Your message has been sent.',
    path: '/thanks',
    noindex: true,
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Message sent</span>
          <h1>Thank you.</h1>
          <p>
            I&apos;ll reply within one business day. If you&apos;d like to move faster, pick a time
            for a free call.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 720 }}>
          <div className="card big">
            <span className="ico">
              <CalendarIcon />
            </span>
            <h3>Book the free 15-minute call</h3>
            <p>Bring your cash balance, monthly burn and ARR.</p>
            <p style={{ marginTop: 16 }}>
              <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Schedule on Google Calendar
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
