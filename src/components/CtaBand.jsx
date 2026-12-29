import React from 'react';
import { Link } from 'react-router-dom';

export const BOOKING_URL = 'https://calendar.app.google/CREjnc5faH3GRvFv6';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/ajaybookkeeping';

export default function CtaBand({
  title = 'Looking at a deal right now?',
  description = 'Tell us about it. You get a written quote and scope by email, usually within one business day.',
  buttonText = 'Request a quote →',
  to = '/contact',
}) {
  return (
    <section>
      <div className="wrap">
        <div className="band rv">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <Link className="btn" to={to}>
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}
