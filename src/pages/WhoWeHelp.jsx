import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand from '../components/CtaBand';

export default function WhoWeHelp() {
  usePageMeta({
    title: 'Who we help: buyers, sellers and referral partners | Ajay Bookkeeping & Advisory LLC',
    description:
      'Quality of Earnings for search funders, SBA buyers, independent sponsors and owners preparing to sell, plus brokers, lawyers, lenders and CPAs.',
    path: '/who-we-help',
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">Who we help</span>
          <h1>Buyers, sellers and the people who advise them.</h1>
          <p className="lead">
            Focused on US businesses with $300K to $3M+ EBITDA, where a careful look at earnings
            matters most and big-firm scopes rarely fit.
          </p>
        </div>
      </section>

      <section id="buyers">
        <div className="wrap split">
          <div>
            <span className="kicker">Buyers</span>
            <h2>Search funders, SBA buyers and independent sponsors.</h2>
            <p>
              You&apos;re about to pay a multiple of someone else&apos;s numbers, and your lender
              and investors will rely on them too. A QoE tells you what the business really earns
              before you commit.
            </p>
            <ul className="tick">
              <li>Know which add-backs will survive before the LOI</li>
              <li>Support your price and terms with evidence</li>
              <li>Give lenders and investors a clear earnings picture</li>
              <li>Find working capital and debt-like items that should reduce the price</li>
            </ul>
          </div>
          <div className="card rv">
            <h3>Start before the LOI</h3>
            <p className="muted">
              A Readiness Check costs far less than a full QoE and can save you from a deal that was
              never going to hold up.
            </p>
            <Link className="btn dark" to="/contact">
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="alt" id="sellers">
        <div className="wrap split">
          <div>
            <span className="kicker">Sellers</span>
            <h2>Owners preparing to sell.</h2>
            <p>
              Every serious buyer will test your EBITDA. Finding the weak add-backs first means you
              set the story, keep the price and avoid a late retrade.
            </p>
            <ul className="tick">
              <li>Test and document each add-back</li>
              <li>Tie revenue to the bank before buyers do</li>
              <li>Understand working capital before it&apos;s negotiated</li>
              <li>Hand your broker a cleaner package</li>
            </ul>
          </div>
          <div className="card rv">
            <h3>Best done early</h3>
            <p className="muted">
              Six to twelve months before listing gives you time to fix what a buyer would find.
            </p>
            <Link className="btn dark" to="/contact">
              Ask about sell-side readiness
            </Link>
          </div>
        </div>
      </section>

      <section id="partners">
        <div className="wrap">
          <div className="head">
            <span className="kicker">Referral partners</span>
            <h2>A dependable QoE resource for your clients.</h2>
            <p className="lead">
              The buyer or seller engages and pays for the QoE. Your client gets a clear,
              independent report, and your deal moves with fewer surprises.
            </p>
          </div>
          <div className="grid g4">
            <div className="card rv">
              <h3>Business brokers</h3>
              <p className="muted">
                Pre-listing earnings checks so listings hold their price through diligence.
              </p>
            </div>
            <div className="card rv">
              <h3>M&amp;A lawyers</h3>
              <p className="muted">
                Findings that feed straight into price adjustments, reps and working capital terms.
              </p>
            </div>
            <div className="card rv">
              <h3>SBA and deal lenders</h3>
              <p className="muted">
                An earnings picture your credit team can rely on, with debt coverage in mind.
              </p>
            </div>
            <div className="card rv">
              <h3>CPAs and accountants</h3>
              <p className="muted">
                When a client buys or sells a business, bring in QoE support without leaving your
                role.
              </p>
            </div>
          </div>
          <p style={{ marginTop: 26 }}>
            Want to talk about working together? <Link to="/contact">Get in touch &rarr;</Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
