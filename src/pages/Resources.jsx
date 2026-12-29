import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand from '../components/CtaBand';

export default function Resources() {
  usePageMeta({
    title: 'Free tools: EBITDA Red Flag Checklist and Cash Bridge | Ajay Bookkeeping & Advisory LLC',
    description:
      'Free tools for business buyers and sellers: the EBITDA Red Flag Checklist and the EBITDA to Buyer Cash Bridge, plus quick QoE explainers.',
    path: '/resources',
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">Free tools</span>
          <h1>Check a deal yourself first.</h1>
          <p className="lead">Practical tools for buyers and sellers. Free, no strings.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="grid g2">
            <div className="card rv">
              <div className="ico">&#10003;</div>
              <h3>EBITDA Red Flag Checklist</h3>
              <p className="muted">
                One page of the checks that show whether a target&apos;s EBITDA is real: revenue
                that may not repeat, add-backs that won&apos;t survive, missing costs, proof of
                cash, working capital and debt-like items.
              </p>
              <Link className="btn dark" to="/contact?r=checklist">
                Get the checklist
              </Link>
            </div>
            <div className="card rv">
              <div className="ico">$</div>
              <h3>EBITDA to Buyer Cash Bridge</h3>
              <p className="muted">
                Shows how reported EBITDA turns into the cash a buyer actually keeps after debt
                service, taxes and capital spending, and why the two are rarely the same.
              </p>
              <Link className="btn dark" to="/contact?r=bridge">
                Get the cash bridge
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="head">
            <span className="kicker">Quick explainers</span>
            <h2>Three things every buyer should know.</h2>
          </div>
          <div className="grid g3">
            <div className="card rv">
              <h3>What a QoE actually is</h3>
              <p className="muted">
                A Quality of Earnings review tests whether reported earnings are real, repeatable
                and supported by records. It sits between the seller&apos;s numbers and your purchase
                price, and it is not an audit.
              </p>
            </div>
            <div className="card rv">
              <h3>The add-backs that fail most</h3>
              <p className="muted">
                Owner pay with no replacement cost, &ldquo;one-time&rdquo; expenses that recur,
                personal expenses without receipts, and pro forma savings that haven&apos;t happened
                yet.
              </p>
            </div>
            <div className="card rv">
              <h3>Why proof of cash matters</h3>
              <p className="muted">
                If monthly revenue doesn&apos;t tie to bank deposits, nothing else in the numbers
                can be trusted. It is the first test worth running on any deal.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Found something that worries you?"
        description="Send it over. A Readiness Check gives you a fast, written second opinion before the LOI."
        buttonText="Request a quote →"
      />
    </>
  );
}
