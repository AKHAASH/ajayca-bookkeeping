import React from 'react';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand, { BOOKING_URL } from '../components/CtaBand';
import { SearchIcon, ShieldCheckIcon, TrendUpIcon } from '../components/Icons';

export default function Resources() {
  usePageMeta({
    title: 'Free resources | SaaS books, MRR and runway explainers | Ajay',
    description:
      'Practical explainers for SaaS founders: MRR vs cash, deferred revenue, and what investors check in SaaS books.',
    path: '/resources',
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Free resources</span>
          <h1>Free resources</h1>
          <p>Practical explainers for SaaS founders. No sign-up needed.</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Tools I use on the free call.</h2>
          <p className="sub">Book the call and I&apos;ll walk you through them with your own numbers.</p>
          <div className="grid3">
            <div className="card lift">
              <span className="ico">
                <TrendUpIcon />
              </span>
              <h3>Runway Calculator</h3>
              <p>
                Cash, burn, MRR, growth and churn in; three scenarios, zero-cash month and decision
                date out.
              </p>
            </div>
            <div className="card lift">
              <span className="ico">
                <ShieldCheckIcon />
              </span>
              <h3>SaaS Books Health Check</h3>
              <p>
                Twenty red/amber/green checks across books, revenue, metrics, cash and tax hygiene.
              </p>
            </div>
            <div className="card lift">
              <span className="ico">
                <SearchIcon />
              </span>
              <h3>Red-Flag Radar</h3>
              <p>Ten things investors&apos; finance teams most often find in SaaS books.</p>
            </div>
          </div>
          <p style={{ marginTop: 22 }}>
            <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a free call
            </a>
          </p>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <article className="post" id="mrr-up-cash-down">
            <h2>Why your MRR is up and your bank balance is down</h2>
            <p>
              Three different numbers get mixed up in a SaaS company. <b>MRR</b> is what customers
              are committed to pay each month; it measures the business, not cash. <b>Cash</b> is
              what actually landed in the bank. <b>Deferred revenue</b> is cash you collected for
              service you still owe.
            </p>
            <p>
              An annual plan paid upfront can make cash jump while MRR stays flat. A wave of refunds
              or Stripe fees can drop cash while MRR climbs. Reading only one of the three leads to
              the wrong call: hiring because cash looks strong, or panicking because cash looks
              weak.
            </p>
            <p>
              <b>What to do:</b> look at all three side by side each month, and make sure your books
              show deferred revenue separately.
            </p>
          </article>
        </div>
      </section>

      <section>
        <div className="wrap">
          <article className="post" id="annual-plans">
            <h2>Annual plans and deferred revenue, in plain English</h2>
            <p>
              If a customer pays $12,000 for a year upfront, you have not earned $12,000 on day
              one. In most cases, accounting standards expect you to recognise about $1,000 a month
              as you deliver the service. Until then, the unearned portion sits on the balance sheet
              as deferred revenue.
            </p>
            <p>
              When books recognise the whole payment on the day it arrives, revenue is overstated
              early and understated later. An investor or acquirer will usually spot this quickly,
              because it breaks the link between billings, revenue and your balance sheet.
            </p>
            <p>
              <b>Quick test:</b> list your annual customers, their start dates and amounts,
              calculate what should remain unearned at month end, and compare it with your deferred
              revenue balance. If the two are far apart, it is worth a closer look. Check with your
              own accountant about how it applies to your contracts.
            </p>
          </article>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <article className="post" id="investor-checks">
            <h2>What investors check in SaaS books</h2>
            <p>
              A finance team doing diligence usually asks the same questions. These are the ones
              I&apos;d make sure you can answer before anyone asks:
            </p>
            <ul>
              <li>
                Does your Stripe (or other processor) activity reconcile to your bank deposits and
                your revenue?
              </li>
              <li>
                Is revenue recognised across the service period, and is there a deferred revenue
                schedule?
              </li>
              <li>Is MRR defined in writing, and can you rebuild it from billing data?</li>
              <li>Is gross margin calculated with hosting, support and payment costs included?</li>
              <li>
                Do your equity accounts match your cap table, and are SAFEs or notes recorded
                properly?
              </li>
              <li>
                Do you know your runway under a downside case, and when you must decide to raise or
                cut?
              </li>
            </ul>
            <p>
              If several answers are &ldquo;not sure&rdquo;, a books review is usually worthwhile
              before you start a raise. Nothing here guarantees an outcome; it simply removes
              avoidable surprises.
            </p>
          </article>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
