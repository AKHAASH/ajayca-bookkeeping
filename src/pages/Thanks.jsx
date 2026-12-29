import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

export default function Thanks() {
  usePageMeta({
    title: 'Thank you | Ajay Bookkeeping & Advisory LLC',
    description: 'Thanks for your request.',
    path: '/thanks',
    noindex: true,
  });

  return (
    <section className="page-hero">
      <div className="wrap">
        <span className="kicker">Received</span>
        <h1>Thank you. Your request is in.</h1>
        <p className="lead">
          You&rsquo;ll get a written reply, usually within one business day. If you asked for a free
          tool, it will arrive by email.
        </p>
        <div className="cta-row">
          <Link className="btn" to="/resources">
            Browse free tools
          </Link>
          <Link className="btn ghost" to="/">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
