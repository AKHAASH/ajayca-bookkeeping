import React from 'react';
import { LINKEDIN_URL } from './CtaBand';

export default function Testimonial() {
  return (
    <section className="testi">
      <div className="wrap">
        <span className="kicker">What a client says</span>
        <blockquote>
          &ldquo;Ajay is a great communicator with superb technical ability in bookkeeping and
          accounting matters. He has always demonstrated integrity in his work, reliability, and
          promptness on all tasks we have assigned to him. If there is any doubt regarding his
          capabilities, feel free to reach out to me on LinkedIn!&rdquo;
        </blockquote>
        <p className="who">
          <b>Adam Weesner</b>
          Managing Partner, AMDG Advisors &middot; LinkedIn recommendation, June 2026 &middot;{' '}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            Read it on LinkedIn &rarr;
          </a>
        </p>
      </div>
    </section>
  );
}
