import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand, { BOOKING_URL } from '../components/CtaBand';
import Testimonial from '../components/Testimonial';

export default function Home() {
  usePageMeta({
    title:
      'Independent Quality of Earnings (QoE) for US business buyers and sellers | Ajay Bookkeeping & Advisory LLC',
    description:
      'Know the real EBITDA before you sign the LOI. Independent Quality of Earnings and financial due diligence for buyers and sellers of US businesses with $300K to $3M+ EBITDA.',
    path: '/',
  });

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="kicker">Independent Quality of Earnings</span>
            <h1>
              Know the <em>real EBITDA</em> before you sign the LOI.
            </h1>
            <p className="lead">
              Independent Quality of Earnings and financial due diligence for buyers and sellers of
              US businesses with $300K to $3M+ EBITDA, including search funders, SBA-financed buyers
              and independent sponsors.
            </p>
            <div className="cta-row">
              <Link className="btn" to="/contact">
                Request a quote &rarr;
              </Link>
              <Link className="btn ghost" to="/resources">
                Free EBITDA Red Flag Checklist
              </Link>
            </div>
            <div className="trust">
              <span>Written quote within 1 business day</span>
              <span>No calls required</span>
              <span>Read-only access, never your bank logins</span>
            </div>
          </div>

          <div
            className="bridge rv"
            role="img"
            aria-label="Illustrative EBITDA bridge from 1.2 million dollars claimed to 1.0 million dollars supported"
          >
            <h3>From the broker&apos;s EBITDA to the real one</h3>
            <div className="sub">What a Quality of Earnings review typically tests</div>
            <div className="brow">
              <span>
                Seller&apos;s adjusted EBITDA (from the CIM)
                <div className="bar">
                  <i style={{ width: '100%' }} />
                </div>
              </span>
              <b>$1,200K</b>
            </div>
            <div className="brow neg">
              <span>
                Owner pay added back, no replacement manager cost
                <div className="bar">
                  <i style={{ width: '8%' }} />
                </div>
              </span>
              <b>&minus;$90K</b>
            </div>
            <div className="brow neg">
              <span>
                &ldquo;One-time&rdquo; repairs that show up every year
                <div className="bar">
                  <i style={{ width: '4%' }} />
                </div>
              </span>
              <b>&minus;$45K</b>
            </div>
            <div className="brow neg">
              <span>
                Personal expenses added back without receipts
                <div className="bar">
                  <i style={{ width: '4%' }} />
                </div>
              </span>
              <b>&minus;$35K</b>
            </div>
            <div className="brow neg">
              <span>
                Revenue that doesn&apos;t tie to bank deposits
                <div className="bar">
                  <i style={{ width: '4%' }} />
                </div>
              </span>
              <b>&minus;$30K</b>
            </div>
            <div className="brow tot">
              <span>EBITDA a buyer can rely on</span>
              <b>$1,000K</b>
            </div>
            <div className="hit">
              At a 5x multiple, <b>$200K of add-backs that don&apos;t hold up = $1,000,000 overpaid.</b>
            </div>
            <div className="illus">Illustrative example, not a client result.</div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap center">
          <div className="head center">
            <span className="kicker">Why it matters</span>
            <h2>Small add-back errors become big price errors.</h2>
            <p className="lead">
              You don&apos;t pay for EBITDA. You pay a multiple of it. Every dollar of earnings that
              isn&apos;t real is multiplied into the price.
            </p>
          </div>
          <div className="math rv">
            <div className="n">
              <b>$300K</b>
              <span>add-backs that won&apos;t survive</span>
            </div>
            <div className="op">&times;</div>
            <div className="n">
              <b>6x</b>
              <span>purchase multiple</span>
            </div>
            <div className="op">=</div>
            <div className="n red">
              <b>$1.8M</b>
              <span>overpaid at close</span>
            </div>
          </div>
          <p className="muted small">Illustrative math. Your multiple and numbers will differ.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <span className="kicker">What we check</span>
            <h2>Six places where earnings quietly fall apart.</h2>
            <p className="lead">
              Every number is tied back to source records: the general ledger, bank statements, tax
              returns and payroll.
            </p>
          </div>
          <div className="grid g3">
            <div className="card rv">
              <div className="ico">1</div>
              <h3>Revenue quality</h3>
              <p>
                Customer concentration, one-time projects, price increases just before sale, and
                revenue recognised before it&apos;s earned.
              </p>
            </div>
            <div className="card rv">
              <div className="ico">2</div>
              <h3>Add-backs</h3>
              <p>
                Each add-back tested for support and for whether it really goes away under a new
                owner. &ldquo;One-time&rdquo; costs that recur get caught.
              </p>
            </div>
            <div className="card rv">
              <div className="ico">3</div>
              <h3>Owner pay and missing costs</h3>
              <p>
                What it really costs to replace the owner, plus family on payroll, unpaid rent and
                costs the business will soon need.
              </p>
            </div>
            <div className="card rv">
              <div className="ico">4</div>
              <h3>Proof of cash</h3>
              <p>
                Reported revenue tied to bank deposits month by month. The single test that catches
                more problems than any other.
              </p>
            </div>
            <div className="card rv">
              <div className="ico">5</div>
              <h3>Working capital</h3>
              <p>
                A normalised peg so you don&apos;t buy a business with stretched payables, old
                receivables or customer deposits you&apos;ll have to honour.
              </p>
            </div>
            <div className="card rv">
              <div className="ico">6</div>
              <h3>Debt-like items</h3>
              <p>
                Deferred revenue, unpaid taxes, sales tax exposure, accrued bonuses and anything else
                that should come off the price.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="head">
            <span className="kicker">Services</span>
            <h2>Three levels, scoped to your deal.</h2>
            <p className="lead" style={{ color: '#b8c3d8' }}>
              Every engagement is quoted in writing after a short intake form. No surprises, no
              hourly meter.
            </p>
          </div>
          <div className="grid g3">
            <div className="card rv">
              <div className="ico">R</div>
              <h3>QoE Readiness Check</h3>
              <p>
                A fast pre-LOI desk review of the seller&apos;s numbers and add-back schedule. Tells
                you whether the deal deserves a full QoE.
              </p>
              <p className="small" style={{ color: 'var(--gold2)' }}>
                About 3 to 5 business days
              </p>
            </div>
            <div className="card rv">
              <div className="ico">C</div>
              <h3>Core QoE</h3>
              <p>
                The full Quality of Earnings report: adjusted EBITDA bridge, revenue and proof of
                cash, working capital and debt-like items.
              </p>
              <p className="small" style={{ color: 'var(--gold2)' }}>
                About 14 days after records arrive
              </p>
            </div>
            <div className="card rv">
              <div className="ico">P</div>
              <h3>QoE Plus</h3>
              <p>
                For larger or messier deals: deeper proof of cash, multiple entities, inventory or
                job costing, and a lender-ready package.
              </p>
              <p className="small" style={{ color: 'var(--gold2)' }}>
                Scoped to the deal
              </p>
            </div>
          </div>
          <p style={{ marginTop: 30 }}>
            <Link className="btn" to="/services">
              See what each includes &rarr;
            </Link>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <span className="kicker">How it works</span>
            <h2>From intake form to written report. No calls required.</h2>
          </div>
          <div className="grid g4 steps">
            <div className="step rv">
              <h3>Tell us about the deal</h3>
              <p className="muted">
                A short intake form: the business, the deal stage and what records exist.
              </p>
            </div>
            <div className="step rv">
              <h3>Get a written quote</h3>
              <p className="muted">
                Scope, timeline and fee by email, with an engagement letter. Nothing is paid before
                you sign.
              </p>
            </div>
            <div className="step rv">
              <h3>Share records securely</h3>
              <p className="muted">
                Exports and statements through a secure link. Read-only, never bank logins.
              </p>
            </div>
            <div className="step rv">
              <h3>Receive your report</h3>
              <p className="muted">
                A clear written report with the adjusted EBITDA bridge and the questions to raise
                before closing.
              </p>
            </div>
          </div>
          <p style={{ marginTop: 26 }}>
            <Link to="/how-it-works">See the full process and document list &rarr;</Link>
          </p>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="head">
            <span className="kicker">Who we help</span>
            <h2>Built for the deals big firms skip.</h2>
            <p className="lead">
              Lower middle market deals deserve the same careful look at earnings as large ones, at
              a scope that fits.
            </p>
          </div>
          <div className="grid g3">
            <div className="card rv">
              <div className="ico">B</div>
              <h3>Buyers</h3>
              <p>
                Search funders, SBA-financed buyers and independent sponsors who need to trust the
                EBITDA before the LOI, and show lenders and investors why.
              </p>
              <Link to="/who-we-help#buyers">For buyers &rarr;</Link>
            </div>
            <div className="card rv">
              <div className="ico">S</div>
              <h3>Sellers</h3>
              <p>
                Owners preparing to sell who want to find the weak add-backs first, so the price
                holds through the buyer&apos;s diligence.
              </p>
              <Link to="/who-we-help#sellers">For sellers &rarr;</Link>
            </div>
            <div className="card rv">
              <div className="ico">P</div>
              <h3>Referral partners</h3>
              <p>
                Brokers, M&amp;A lawyers, lenders and CPAs who want a dependable QoE resource for
                their clients&apos; deals.
              </p>
              <Link to="/who-we-help#partners">For partners &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap fund">
          <div>
            <span className="kicker">Also</span>
            <h2>Fund accounting for sponsors and funds.</h2>
            <p style={{ color: '#b8c3d8' }}>
              Alongside Quality of Earnings, Ajay works on fund accounting for a US private credit
              fund. That means the investor side of a deal is familiar ground too.
            </p>
            <Link to="/services#fund" style={{ color: 'var(--gold2)' }}>
              More on fund accounting &rarr;
            </Link>
          </div>
          <div className="pills">
            <span>NAV</span>
            <span>Management fees</span>
            <span>Carried interest</span>
            <span>Capital calls</span>
            <span>Distributions</span>
            <span>Capital activity</span>
            <span>Rebalancing</span>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <span className="kicker">Who you work with</span>
            <h2>Hi, I&apos;m Ajay.</h2>
            <p>
              I founded Ajay Bookkeeping &amp; Advisory LLC to give buyers and sellers of smaller
              businesses an independent, careful look at earnings before money changes hands. I
              trained at PwC, I&apos;m QuickBooks Certified, and I also work on fund accounting for
              a US private credit fund.
            </p>
            <p>You deal with me directly, from the first question to the final report.</p>
            <div className="creds">
              <span>Ex-PwC</span>
              <span>QuickBooks Certified</span>
              <span>Fund accounting</span>
            </div>
            <p style={{ marginTop: 18 }}>
              <Link to="/about">More about me &rarr;</Link>
            </p>
          </div>
          <div className="photo">
            <img
              src="/assets/ajay.jpg"
              alt="Ajay, founder of Ajay Bookkeeping & Advisory LLC"
              width="700"
              height="700"
              loading="lazy"
            />
            <span className="chip">Ajay &middot; Independent Quality of Earnings</span>
          </div>
        </div>
      </section>

      <Testimonial />

      <section>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="head">
            <span className="kicker">Questions</span>
            <h2>Good questions to ask first.</h2>
          </div>
          <details>
            <summary>Is a Quality of Earnings review an audit?</summary>
            <p>
              No. It is a review of the records provided, focused on whether reported earnings are
              real and repeatable. It is not an audit, attest engagement or guarantee, and it does
              not replace legal or tax advice.
            </p>
          </details>
          <details>
            <summary>Do you need my bank or accounting logins?</summary>
            <p>
              No. We work from exports and statements shared through a secure link. Read-only access
              is fine if that&apos;s easier for you, but we never ask for bank logins.
            </p>
          </details>
          <details>
            <summary>How long does it take?</summary>
            <p>
              A Readiness Check usually takes 3 to 5 business days. A Core QoE usually takes about
              14 days after the records arrive. Your quote gives the exact timeline.
            </p>
          </details>
          <details>
            <summary>What if the books are messy?</summary>
            <p>
              That&apos;s common in smaller businesses and it&apos;s exactly when a QoE matters
              most. We&apos;ll tell you in the quote what extra work is needed, before you commit.
            </p>
          </details>
          <details>
            <summary>Do I have to get on a call?</summary>
            <p>
              No. Everything can run by email and secure file sharing. If you&apos;d like a call,
              you can{' '}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                book 15 minutes
              </a>{' '}
              any time.
            </p>
          </details>
          <details>
            <summary>Where are you based?</summary>
            <p>
              Ajay Bookkeeping &amp; Advisory LLC is registered in Sheridan, Wyoming. We work
              fully remotely with clients across the US, on US business hours, over video calls
              and secure file sharing.
            </p>
          </details>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
