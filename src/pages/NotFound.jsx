import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta({
    title: 'Page not found | Ajay Bookkeeping & Advisory LLC',
    description: 'Page not found.',
    path: '/404',
    noindex: true,
  });

  return (
    <section className="page-hero">
      <div className="wrap">
        <span className="kicker">404</span>
        <h1>That page doesn&apos;t exist.</h1>
        <p className="lead">It may have moved when the site was updated.</p>
        <div className="cta-row">
          <Link className="btn" to="/">
            Go to the home page
          </Link>
          <Link className="btn ghost" to="/contact">
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
