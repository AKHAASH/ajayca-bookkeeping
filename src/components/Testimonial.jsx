import React from 'react';

export default function Testimonial({ light = false }) {
  return (
    <section className={`testi${light ? ' light' : ''}`}>
      <div className="wrap">
        <span className="kicker gold">What a client says</span>
        <blockquote>
          Ajay is a great communicator with superb technical ability in bookkeeping and accounting
          matters. He has always demonstrated integrity in his work, reliability, and promptness on
          all tasks we have assigned to him. If there is any doubt regarding his capabilities, feel
          free to reach out to me on LinkedIn!
        </blockquote>
        <p className="who">
          <b>Adam Weesner</b>
          Managing Partner, AMDG Advisors &middot; Client recommendation on LinkedIn, June 2026
          <br />
          <a
            href="https://www.linkedin.com/in/ajaybookkeeping"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read it on LinkedIn &rarr;
          </a>
        </p>
      </div>
    </section>
  );
}
