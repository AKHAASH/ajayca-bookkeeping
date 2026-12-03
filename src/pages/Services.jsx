import React from 'react';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand from '../components/CtaBand';
import {
  BarChartIcon,
  CalendarIcon,
  FileTextIcon,
  RefreshIcon,
  SearchIcon,
  ShieldCheckIcon,
  TrendUpIcon,
} from '../components/Icons';

export default function Services() {
  usePageMeta({
    title: 'Services | Books Review, Runway Plan and ongoing support | Ajay',
    description:
      'Books Review, Runway Plan and 30 days of support for US B2B SaaS founders, plus optional ongoing bookkeeping and support.',
    path: '/services',
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Services</span>
          <h1>One lead offer, and optional ongoing support.</h1>
          <p>Start with a one-time review and plan. Keep going monthly only if it helps.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="flow">
            <div className="flowstep">
              <b>1</b>
              <span>Free call</span>
            </div>
            <i />
            <div className="flowstep">
              <b>2</b>
              <span>Books Review</span>
            </div>
            <i />
            <div className="flowstep">
              <b>3</b>
              <span>Runway Plan</span>
            </div>
            <i />
            <div className="flowstep">
              <b>4</b>
              <span>30 days support</span>
            </div>
            <i />
            <div className="flowstep dashed">
              <b>5</b>
              <span>Ongoing (optional)</span>
            </div>
          </div>

          <div className="grid2" style={{ marginTop: 34 }}>
            <div className="card big" id="review">
              <span className="pill">STEP 1 &middot; ONE-TIME</span>
              <span className="ico">
                <SearchIcon />
              </span>
              <h3>Books Review</h3>
              <p>A look back across your last 12 months.</p>
              <ul className="tick">
                <li>Bank, credit card and payment-processor reconciliation checks</li>
                <li>Revenue recognition for annual, monthly and usage plans</li>
                <li>Deferred revenue schedule, reconciled to the balance sheet</li>
                <li>Accruals, prepaid and cost classification</li>
                <li>Equity, SAFEs/notes and cap-table tie-out (flagged for your accountant)</li>
                <li>MRR/ARR waterfall, retention, CAC payback, gross margin, burn multiple</li>
              </ul>
            </div>

            <div className="card big" id="runway">
              <span className="pill">STEP 2 &middot; ONE-TIME</span>
              <span className="ico">
                <TrendUpIcon />
              </span>
              <h3>Runway Plan</h3>
              <p>A look forward, built on corrected numbers.</p>
              <ul className="tick">
                <li>13-week cash forecast</li>
                <li>12-month driver-based forecast</li>
                <li>Base, downside and hiring scenarios with your zero-cash and decision dates</li>
                <li>Early-warning triggers: &ldquo;if X happens, do Y&rdquo;</li>
                <li>Investor-readiness gap list and data-room checklist</li>
                <li>Ranked 30/60/90-day action list</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="grid2">
            <div className="card big">
              <span className="pill">INCLUDED</span>
              <span className="ico">
                <CalendarIcon />
              </span>
              <h3>30 days of support</h3>
              <p>
                For 30 days after delivery: two 45-minute calls in total and up to about four hours
                of questions and decision support by email, with replies within one business day.
              </p>
            </div>
            <div className="card big" id="monthly">
              <span className="pill">OPTIONAL &middot; ONGOING</span>
              <span className="ico">
                <RefreshIcon />
              </span>
              <h3>Ongoing bookkeeping and support</h3>
              <p>
                If you want the numbers kept right month after month, ongoing bookkeeping is
                available. Anything else you need is discussed with you and put together as a
                customised package.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="kicker">Deliverables</span>
          <h2>What&apos;s in the report.</h2>
          <div className="grid3">
            <div className="card lift">
              <span className="ico">
                <FileTextIcon />
              </span>
              <h3>Plain-English summary</h3>
              <p>What looks right, what needs attention, and what to do first.</p>
            </div>
            <div className="card lift">
              <span className="ico">
                <ShieldCheckIcon />
              </span>
              <h3>Ranked findings</h3>
              <p>
                Each finding rated Critical, Important or Housekeeping, with evidence and a
                recommended fix.
              </p>
            </div>
            <div className="card lift">
              <span className="ico">
                <BarChartIcon />
              </span>
              <h3>Excel pack</h3>
              <p>
                MRR waterfall, deferred revenue schedule, cash forecast and scorecard, with live
                formulas you can reuse.
              </p>
            </div>
            <div className="card lift">
              <span className="ico">
                <RefreshIcon />
              </span>
              <h3>Suggested adjustments</h3>
              <p>
                A list of journal entries for your bookkeeper to post. I don&apos;t change your
                books unless we agree it separately.
              </p>
            </div>
            <div className="card lift">
              <span className="ico">
                <ShieldCheckIcon />
              </span>
              <h3>Investor-readiness scorecard</h3>
              <p>Red/amber/green on the checks a finance team runs in diligence.</p>
            </div>
            <div className="card lift">
              <span className="ico">
                <TrendUpIcon />
              </span>
              <h3>Runway plan</h3>
              <p>Three scenarios, decision dates and triggers.</p>
            </div>
          </div>
          <p className="note" style={{ marginTop: 28 }}>
            <b>Scope.</b> The review covers the records you provide. It is not an audit. Other
            services are discussed with you and customised to your company.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
