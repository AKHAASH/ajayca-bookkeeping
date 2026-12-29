import React from 'react';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand from '../components/CtaBand';

export default function HowItWorks() {
  usePageMeta({
    title: 'How a Quality of Earnings review works | Ajay Bookkeeping & Advisory LLC',
    description:
      'From a short intake form to a written QoE report: fixed-fee quote, secure records, analysis and report. No calls required.',
    path: '/how-it-works',
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">How it works</span>
          <h1>Simple, written and secure.</h1>
          <p className="lead">
            Everything can run by email and secure file sharing. Calls are welcome, never required.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="grid g2 steps">
            <div className="step card rv">
              <h3>Tell us about the deal</h3>
              <p className="muted">
                Fill in the short intake form: the business, its approximate EBITDA, the deal stage,
                and the accounting system. Takes about 3 minutes.
              </p>
            </div>
            <div className="step card rv">
              <h3>Receive a written quote</h3>
              <p className="muted">
                Usually within one business day: the scope, the timeline, a fixed fee and an
                engagement letter. Nothing is paid before you sign.
              </p>
            </div>
            <div className="step card rv">
              <h3>Share the records</h3>
              <p className="muted">
                Upload exports and statements through a secure link. Read-only access is fine. We
                never ask for bank logins.
              </p>
            </div>
            <div className="step card rv">
              <h3>Analysis, with questions as we go</h3>
              <p className="muted">
                We tie every number to source records and send questions in batches, so the seller
                isn&apos;t buried in requests.
              </p>
            </div>
            <div className="step card rv">
              <h3>Your written report</h3>
              <p className="muted">
                The adjusted EBITDA bridge, findings by area, and the issues to raise in price or
                terms before closing.
              </p>
            </div>
            <div className="step card rv">
              <h3>Optional walkthrough</h3>
              <p className="muted">
                If you want one, a short video call to walk through the findings with you, your
                lender or your partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap split">
          <div>
            <span className="kicker">Documents</span>
            <h2>What we usually ask for.</h2>
            <p className="muted">
              Don&apos;t worry if some of these are missing. The quote will say what&apos;s needed
              for your deal.
            </p>
            <ul className="tick docs">
              <li>Profit and loss and balance sheet: last 3 years plus year to date</li>
              <li>General ledger detail for the same period</li>
              <li>Bank and credit card statements: last 24 months</li>
              <li>Business tax returns: last 3 years</li>
              <li>Payroll reports, including owner and family pay</li>
              <li>Accounts receivable and payable agings</li>
              <li>Revenue by customer (top customers at minimum)</li>
              <li>The seller&apos;s add-back schedule, CIM or listing</li>
              <li>Debt, lease and key contract documents</li>
              <li>Sales tax filings, if the business collects sales tax</li>
            </ul>
          </div>
          <div className="card rv">
            <h3>How your data is handled</h3>
            <ul className="tick">
              <li>Secure file sharing, not email attachments, for sensitive records</li>
              <li>Read-only access only; never bank logins</li>
              <li>Happy to sign an NDA before records are shared</li>
              <li>Records used only for your engagement</li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to see the real EBITDA?"
        description="Start with the intake form. You'll have a written quote, usually within one business day."
        buttonText="Start the intake form →"
      />
    </>
  );
}
