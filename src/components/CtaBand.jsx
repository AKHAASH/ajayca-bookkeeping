import React from 'react';

export const BOOKING_URL = 'https://calendar.app.google/CREjnc5faH3GRvFv6';

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap">
        <h2>See your runway in 15 minutes.</h2>
        <p>
          Bring your cash balance, monthly burn and ARR. I&apos;ll show you three versions of your
          next 12 months, and the first things worth checking in your books. No pitch. Just your
          numbers.
        </p>
        <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Book a free 15-minute call
        </a>
      </div>
    </section>
  );
}
