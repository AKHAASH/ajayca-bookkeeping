import React from 'react';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand from '../components/CtaBand';
import { BarChartIcon, FileTextIcon } from '../components/Icons';

export default function HowItWorks() {
  usePageMeta({
    title: 'How it works | Books review in about 7 business days | Ajay',
    description:
      'From a free 15-minute call to a written report, runway plan and 30 days of support. Read-only access, clear scope, fixed timeline.',
    path: '/how-it-works',
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Process</span>
          <h1>How it works</h1>
          <p>Clear scope, a fixed timeline, and read-only access. Here is exactly what happens.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="timeline">
            <div className="step">
              <b>DAY 0</b>
              <h3>Free call</h3>
              <p>15 minutes. Your runway in three scenarios and a first look at your numbers.</p>
            </div>
            <div className="step">
              <b>DAY 0&ndash;1</b>
              <h3>Kick-off</h3>
              <p>Written scope, short questionnaire, and a read-only access checklist.</p>
            </div>
            <div className="step">
              <b>DAY 1&ndash;4</b>
              <h3>Review</h3>
              <p>Tie-out, books review and metrics rebuild from your source data.</p>
            </div>
            <div className="step">
              <b>DAY 4&ndash;6</b>
              <h3>Plan</h3>
              <p>Runway model, scenarios, investor-readiness gaps and action list.</p>
            </div>
            <div className="step">
              <b>DAY 6&ndash;7</b>
              <h3>Delivery</h3>
              <p>Report and Excel pack, walkthrough calls, then 30 days of support.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="grid2">
            <div className="card">
              <span className="ico">
                <FileTextIcon />
              </span>
              <h3>What I need from you</h3>
              <ul className="tick">
                <li>Read-only access to QuickBooks Online or Xero (or reports from your accountant)</li>
                <li>Billing reports from Stripe, Chargebee or similar</li>
                <li>Bank and card statements as files (PDF or CSV)</li>
                <li>A list of annual contracts and a cap-table summary</li>
                <li>About 30 minutes for a kick-off questionnaire</li>
              </ul>
            </div>
            <div className="card">
              <span className="ico">
                <BarChartIcon />
              </span>
              <h3>What you get</h3>
              <ul className="tick">
                <li>A plain-English report with ranked findings</li>
                <li>An Excel pack with your runway in three scenarios</li>
                <li>A fix list your bookkeeper can act on</li>
                <li>30 days of support after delivery</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <h2>How findings are rated.</h2>
          <div className="card" style={{ marginBottom: 14 }}>
            <h3 style={{ color: '#d64545' }}>Critical</h3>
            <p>
              Could materially change reported revenue, ARR or cash, or would likely stop a deal in
              diligence. Fix before any raise.
            </p>
          </div>
          <div className="card" style={{ marginBottom: 14 }}>
            <h3 style={{ color: '#b88700' }}>Important</h3>
            <p>Weakens credibility or planning. Fix within about 60 days.</p>
          </div>
          <div className="card">
            <h3 style={{ color: '#1f9d6b' }}>Housekeeping</h3>
            <p>Tidy-ups that improve speed and accuracy. Fix within about 90 days.</p>
          </div>
          <p style={{ marginTop: 20 }}>
            Every finding includes what I saw, the evidence, why it matters, the recommended fix and
            who owns it.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
