import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

export default function Services() {
  usePageMeta({
    title: 'QoE services: Readiness Check, Core QoE, QoE Plus | Ajay Bookkeeping & Advisory LLC',
    description:
      'Quality of Earnings scoped to your deal: a pre-LOI Readiness Check, a full Core QoE, or QoE Plus for larger deals. Sell-side readiness and fund accounting too.',
    path: '/services',
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">Services</span>
          <h1>Quality of Earnings, scoped to your deal.</h1>
          <p className="lead">
            Three levels of review, each quoted in writing after a short intake form. You see the
            scope, timeline and fee before anything starts.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="grid g3">
            <div className="card tier rv" id="readiness">
              <span className="tag">Before the LOI</span>
              <h3>QoE Readiness Check</h3>
              <p className="muted">
                A fast desk review to decide whether a deal deserves a full QoE, and what to ask the
                seller first.
              </p>
              <ul>
                <li>Review of the seller&apos;s P&amp;L, add-back schedule and CIM</li>
                <li>Red flags on revenue, add-backs and owner pay</li>
                <li>Quick revenue-to-bank sense check</li>
                <li>A prioritised question list for the broker or seller</li>
                <li>Short written summary</li>
              </ul>
              <div className="when">
                About 3 to 5 business days &middot; Readiness fee credited toward a Core QoE if you
                go ahead within 30 days
              </div>
            </div>

            <div className="card tier feat rv" id="core">
              <span className="tag">Under LOI</span>
              <h3>Core QoE</h3>
              <p className="muted">
                The full Quality of Earnings report for buyers, lenders and investors.
              </p>
              <ul>
                <li>Adjusted EBITDA bridge, add-back by add-back</li>
                <li>Revenue quality and customer concentration</li>
                <li>Proof of cash: revenue tied to bank deposits</li>
                <li>Normalised working capital and peg support</li>
                <li>Debt-like items and price adjustments</li>
                <li>Written report plus a list of issues to raise before closing</li>
              </ul>
              <div className="when">About 14 days after records arrive</div>
            </div>

            <div className="card tier rv" id="plus">
              <span className="tag">Bigger or messier deals</span>
              <h3>QoE Plus</h3>
              <p className="muted">
                For deals with more moving parts, or where a lender needs a fuller package.
              </p>
              <ul>
                <li>Everything in Core QoE</li>
                <li>Deeper monthly proof of cash</li>
                <li>Multiple entities or locations</li>
                <li>Inventory or job-costing review</li>
                <li>Lender-ready presentation of findings</li>
              </ul>
              <div className="when">Timeline set in your quote</div>
            </div>
          </div>
        </div>
      </section>

      <section className="alt" id="sell-side">
        <div className="wrap split">
          <div>
            <span className="kicker">For sellers</span>
            <h2>Sell-side readiness.</h2>
            <p>
              Buyers will run a QoE on your business. Running one first lets you find the weak
              add-backs, fix the records and defend your price, instead of renegotiating it under
              pressure.
            </p>
            <ul className="tick">
              <li>Add-back schedule tested and documented</li>
              <li>Revenue tied to bank deposits before a buyer asks</li>
              <li>Working capital and debt-like items understood early</li>
              <li>A clean story for your broker and buyers</li>
            </ul>
          </div>
          <div className="card rv">
            <h3>What&apos;s not included</h3>
            <p className="muted">So expectations are clear from the start:</p>
            <ul className="tick x">
              <li>An audit or any other attest engagement</li>
              <li>A valuation opinion or fairness opinion</li>
              <li>Tax returns or legal advice</li>
              <li>A guarantee of any deal outcome</li>
            </ul>
            <p className="small muted" style={{ marginTop: 14 }}>
              Every engagement is a review of the records provided.
            </p>
          </div>
        </div>
      </section>

      <section className="dark" id="fund">
        <div className="wrap fund">
          <div>
            <span className="kicker">Fund accounting</span>
            <h2>The investor side of the deal.</h2>
            <p style={{ color: '#b8c3d8' }}>
              Ajay also works on fund accounting for a US private credit fund. For independent
              sponsors and small funds, that experience helps when deal structures, investor returns
              and reporting need to be right.
            </p>
          </div>
          <div>
            <div className="pills" style={{ marginBottom: 18 }}>
              <span>NAV</span>
              <span>Management fees</span>
              <span>Carried interest</span>
              <span>Capital calls</span>
              <span>Distributions</span>
              <span>Capital activity</span>
              <span>Rebalancing</span>
            </div>
            <p style={{ color: '#b8c3d8' }}>
              Interested in deal-level investor reporting, such as a waterfall showing capital
              calls, distributions, preferred return, fees and promote?{' '}
              <Link to="/contact" style={{ color: 'var(--gold2)' }}>
                Ask in your quote request &rarr;
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <span className="kicker">Pricing</span>
            <h2>A written quote for every deal.</h2>
            <p className="lead">
              Fees depend on the size of the business, the number of entities and bank accounts, and
              the state of the records. You get a fixed fee in writing, with an engagement letter,
              before any work or payment.
            </p>
          </div>
          <Link className="btn dark" to="/contact">
            Request a quote &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
