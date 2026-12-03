import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import { BOOKING_URL } from '../components/CtaBand';

export default function NotFound() {
  usePageMeta({
    title: 'Page not found | Ajay',
    description: 'Page not found.',
    path: '/404',
    noindex: true,
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">404</span>
          <h1>That page wasn&apos;t found.</h1>
          <p>The link may be old. Try the home page, or book a free call.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p>
            <Link className="btn dark" to="/">
              Go to home page
            </Link>{' '}
            &nbsp;{' '}
            <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a free call
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
