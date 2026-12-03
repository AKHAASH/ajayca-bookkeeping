import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand, { BOOKING_URL } from '../components/CtaBand';
import Testimonial from '../components/Testimonial';
import {
  BarChartIcon,
  CalendarIcon,
  ClockIcon,
  DollarIcon,
  FileTextIcon,
  LayersIcon,
  LockIcon,
  RefreshIcon,
  TrendUpIcon,
  UserIcon,
} from '../components/Icons';

export default function Home() {
  usePageMeta({
    title: 'Ajay | Books review and cash runway plan for US B2B SaaS founders',
    description:
      'One-time CFO-style review of your last 12 months of books and billing, plus a 6-12 month runway plan and 30 days of support. For US B2B SaaS founders at $500K-$5M ARR.',
    path: '/',
  });

  return (
    <>
      <section className="hero">
        <div className="wrap grid">
          <div>
            <span className="eyebrow">For US B2B SaaS founders &middot; $500K&ndash;$5M ARR</span>
            <h1>
              Know your <em>cash runway.</em> Trust your numbers.
            </h1>
            <p className="lead">
              A one-time, CFO-style review of your last 12 months of books and billing data, with a
              6&ndash;12 month runway plan and 30 days of support. You keep your bookkeeper. You
              don&apos;t need a full-time CFO.
            </p>
            <div className="cta">
              <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a free 15-minute call
              </a>
              <Link className="btn ghost" to="/how-it-works">
                See how it works
              </Link>
            </div>
            <div className="trust">
              <span>
                <b>CA (ICAI)</b>
              </span>
              <span>
                <b>Ex-PwC</b> Senior Associate
              </span>
              <span>
                <b>QuickBooks</b> Certified, Level 2
              </span>
            </div>
          </div>

          <div
            className="dash"
            role="img"
            aria-label="Illustrative dashboard showing MRR, cash, deferred revenue and a runway chart in three scenarios"
          >
            <div className="dash-top">
              <i />
              <i />
              <i />
              <span>Runway snapshot &middot; illustrative</span>
            </div>
            <div className="kpis">
              <div>
                <small>MRR</small>
                <b>$96K</b>
                <em className="up">&#9650; steady</em>
              </div>
              <div>
                <small>Cash</small>
                <b>$410K</b>
                <em className="dn">&#9660; falling</em>
              </div>
              <div>
                <small>Deferred revenue</small>
                <b>$188K</b>
                <em>owed service</em>
              </div>
            </div>
            <svg viewBox="0 0 420 190" className="dchart">
              <g stroke="#e6ebf5">
                <line x1="30" y1="20" x2="410" y2="20" />
                <line x1="30" y1="60" x2="410" y2="60" />
                <line x1="30" y1="100" x2="410" y2="100" />
                <line x1="30" y1="140" x2="410" y2="140" />
              </g>
              <line x1="30" y1="160" x2="410" y2="160" stroke="#14213d" strokeWidth="1.5" />
              <polyline
                points="30,34 80,48 130,63 180,80 230,100 280,121 330,142 385,160"
                fill="none"
                stroke="#1f9d6b"
                strokeWidth="3"
              />
              <polyline
                points="30,34 80,52 130,76 180,102 230,132 275,158 288,160"
                fill="none"
                stroke="#d64545"
                strokeWidth="3"
              />
              <polyline
                points="30,34 80,45 130,57 180,67 230,78 280,88 330,98 400,108"
                fill="none"
                stroke="#1a56aa"
                strokeWidth="3"
                strokeDasharray="7 5"
              />
              <line
                x1="180"
                y1="14"
                x2="180"
                y2="160"
                stroke="#f5b82e"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <rect x="124" y="2" width="112" height="20" rx="10" fill="#f5b82e" />
              <text
                x="180"
                y="16"
                fontSize="11"
                fontWeight="700"
                textAnchor="middle"
                fill="#0a1a3a"
              >
                Decision date
              </text>
              <text x="30" y="180" fontSize="10.5" fill="#5b6785">
                Today
              </text>
              <text x="372" y="180" fontSize="10.5" fill="#5b6785">
                Month 12
              </text>
            </svg>
            <div className="legend">
              <span>
                <i className="g" />
                Base
              </span>
              <span>
                <i className="r" />
                Downside
              </span>
              <span>
                <i className="b" />
                Growth case
              </span>
            </div>
            <small className="dnote">
              Illustrative example only. Your free call uses your own numbers.
            </small>
          </div>
        </div>
      </section>

      <section className="strip">
        <div className="wrap">
          <div className="stats">
            <div>
              <span className="ico">
                <ClockIcon />
              </span>
              <b>About 7 business days</b>
              <span>from receiving your data</span>
            </div>
            <div>
              <span className="ico">
                <LockIcon />
              </span>
              <b>Read-only access</b>
              <span>to your books and billing</span>
            </div>
            <div>
              <span className="ico">
                <UserIcon />
              </span>
              <b>Your bookkeeper stays</b>
              <span>no switch needed</span>
            </div>
            <div>
              <span className="ico">
                <CalendarIcon />
              </span>
              <b>30 days of support</b>
              <span>after the report</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="kicker">Sound familiar?</span>
          <h2>If any of these sound familiar, we should talk.</h2>
          <p className="sub">
            These are the questions SaaS founders tell me keep them up at night. Most can be
            answered from data you already have.
          </p>
          <div className="grid3">
            <div className="card lift">
              <span className="ico">
                <TrendUpIcon />
              </span>
              <h3>&ldquo;MRR is up, but the bank balance is down.&rdquo;</h3>
              <p>
                Annual plans, refunds, fees and timing can make revenue, billings and cash tell
                three different stories. I show you which is which.
              </p>
            </div>
            <div className="card lift">
              <span className="ico">
                <RefreshIcon />
              </span>
              <h3>&ldquo;Stripe doesn&apos;t match our books.&rdquo;</h3>
              <p>
                Payouts, fees, disputes and sales tax often land in the wrong place. A
                reconciliation shows where the gap is and what it does to reported revenue.
              </p>
            </div>
            <div className="card lift">
              <span className="ico">
                <LayersIcon />
              </span>
              <h3>&ldquo;An investor asked for a deferred revenue schedule.&rdquo;</h3>
              <p>
                If you can&apos;t produce one quickly, that is a diligence flag. I build it from
                your billing data and check it against your balance sheet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <span className="kicker">The path</span>
          <h2>One clear path, from a free call to a plan you can act on.</h2>
          <p className="sub">Every step has a defined scope and a written deliverable.</p>
          <div className="steps3">
            <div className="stepcard">
              <div className="num">1</div>
              <h3>Free 15-minute call</h3>
              <p>
                Bring five numbers. You leave with your runway in three scenarios and the first
                things I&apos;d check in your books.
              </p>
            </div>
            <div className="stepcard">
              <div className="num">2</div>
              <h3>Books Review</h3>
              <p>
                I review 12 months of books and billing data (read-only access): reconciliations,
                revenue recognition, deferred revenue, margins and your SaaS metrics.
              </p>
            </div>
            <div className="stepcard">
              <div className="num">3</div>
              <h3>Runway Plan + 30 days</h3>
              <p>
                A CFO-style report with a 6&ndash;12 month runway plan and a ranked fix list, then
                30 days of questions and decision support.
              </p>
            </div>
          </div>
          <p style={{ marginTop: 28 }}>
            <Link className="btn dark" to="/services">
              Explore the services
            </Link>
          </p>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <span className="kicker">On the free call</span>
            <h2>What you&apos;ll see on the free call.</h2>
            <p className="sub" style={{ marginBottom: 12 }}>
              Five things most SaaS founders have never seen about their own company.
            </p>
            <ul className="tick">
              <li>
                <b>Runway Reality Check:</b> your zero-cash date in three scenarios, plus your
                &ldquo;decision date&rdquo;.
              </li>
              <li>
                <b>Three Numbers Test:</b> MRR vs billings vs booked revenue vs cash, and where they
                differ.
              </li>
              <li>
                <b>Deferred Revenue Check:</b> what your balance sheet should say about annual plans.
              </li>
              <li>
                <b>Investor-Readiness Scorecard:</b> 20 red/amber/green checks, with your top three
                reds.
              </li>
              <li>
                <b>Red-Flag Radar:</b> the ten things investors&apos; finance teams most often find
                in SaaS books.
              </li>
            </ul>
            <p style={{ marginTop: 22 }}>
              <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book the free call
              </a>
            </p>
          </div>
          <div className="card scorecard">
            <span className="pill">SAMPLE DATA</span>
            <h3>Investor-Readiness Scorecard</h3>
            <p style={{ marginBottom: 12 }}>An example of how a result is shown.</p>
            <div className="bar">
              <i className="g" style={{ width: '55%' }} />
              <i className="a" style={{ width: '30%' }} />
              <i className="r" style={{ width: '15%' }} />
            </div>
            <div className="score">
              <span>
                <i className="dot g" />
                11 green
              </span>
              <span>
                <i className="dot a" />6 amber
              </span>
              <span>
                <i className="dot r" />3 red
              </span>
            </div>
            <ul className="tick">
              <li>Bank accounts reconciled monthly</li>
              <li>Stripe clearing account explained</li>
              <li>Deferred revenue schedule exists</li>
              <li style={{ color: '#a33' }}>Annual plans booked on payment date</li>
              <li style={{ color: '#a33' }}>No 13-week cash forecast</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="navy">
        <div className="wrap">
          <span className="kicker gold">The review</span>
          <h2>What I check in your books.</h2>
          <p className="sub">
            The areas where SaaS books most often go wrong, and where it matters most to investors
            and acquirers.
          </p>
          <div className="grid3">
            <div className="card">
              <span className="ico">
                <FileTextIcon />
              </span>
              <h3>Revenue recognition</h3>
              <p>
                Revenue recognised across the service period, with setup fees, credits and refunds
                handled correctly.
              </p>
            </div>
            <div className="card">
              <span className="ico">
                <LayersIcon />
              </span>
              <h3>Deferred revenue</h3>
              <p>A schedule built from billing data and reconciled to the balance sheet.</p>
            </div>
            <div className="card">
              <span className="ico">
                <RefreshIcon />
              </span>
              <h3>Billing-to-bank tie-out</h3>
              <p>
                Stripe or Chargebee payouts, fees, refunds and disputes matched to the bank and the
                books.
              </p>
            </div>
            <div className="card">
              <span className="ico">
                <DollarIcon />
              </span>
              <h3>Gross margin and costs</h3>
              <p>
                Hosting, support and payment costs classified so your SaaS gross margin is honest.
              </p>
            </div>
            <div className="card">
              <span className="ico">
                <BarChartIcon />
              </span>
              <h3>SaaS metrics</h3>
              <p>
                MRR and ARR waterfall, retention, CAC payback and burn multiple, each with a written
                definition.
              </p>
            </div>
            <div className="card">
              <span className="ico">
                <TrendUpIcon />
              </span>
              <h3>Cash and runway</h3>
              <p>
                A 13-week cash view and a 12-month forecast with base, downside and hiring
                scenarios.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="grid2">
            <div className="card fit">
              <h3>This is a fit if&hellip;</h3>
              <ul className="tick">
                <li>You run a US B2B SaaS company, roughly $500K&ndash;$5M ARR.</li>
                <li>
                  You already have a bookkeeper or accountant and want a second, SaaS-specialist
                  view.
                </li>
                <li>
                  You are planning a raise, a hire, or simply want to sleep better about cash.
                </li>
                <li>
                  You bill through Stripe, Chargebee or similar, and use QuickBooks or Xero.
                </li>
              </ul>
            </div>
            <div className="card notfit">
              <h3>This is not&hellip;</h3>
              <ul className="tick ux x">
                <li>An audit, certification or tax return.</li>
                <li>A promise that you&apos;ll raise money.</li>
                <li>A replacement for your bookkeeper (I hand them a clear fix list).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap split">
          <div>
            <span className="kicker">Your advisor</span>
            <h2>Hi, I&apos;m Ajay.</h2>
            <p>
              I&apos;m a Chartered Accountant (ICAI) and former Senior Associate at PwC, QuickBooks
              Certified (Level 2). I started Ajay Bookkeeping &amp; Advisory to give SaaS founders
              what large finance teams get: clean numbers, plain-English answers and a plan for the
              cash.
            </p>
            <div className="creds">
              <span>CA (ICAI)</span>
              <span>Ex-PwC</span>
              <span>QuickBooks Certified L2</span>
            </div>
            <p style={{ marginTop: 18 }}>
              <Link to="/about">More about me &rarr;</Link>
            </p>
          </div>
          <div className="photo">
            <img
              className="about-photo"
              src="/assets/ajay.jpg"
              alt="Ajay, Chartered Accountant and founder of Ajay Bookkeeping & Advisory"
              width="760"
              height="760"
              loading="lazy"
            />
            <span className="chip">Chartered Accountant &middot; Ex-PwC</span>
          </div>
        </div>
      </section>

      <Testimonial />

      <section>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <span className="kicker">FAQ</span>
          <h2>Questions founders ask.</h2>
          <details>
            <summary>Is this an audit?</summary>
            <p>
              No. It is a review of the records you provide. An audit is a separate, formal
              assurance engagement. I tell you what I found, what it means and how to fix it.
            </p>
          </details>
          <details>
            <summary>Do you replace my bookkeeper?</summary>
            <p>
              No. I review the work and give them a clear list of suggested adjustments. Many
              bookkeepers welcome a SaaS specialist&apos;s second look.
            </p>
          </details>
          <details>
            <summary>What access do you need?</summary>
            <p>
              Read-only access to your accounting file and billing reports, plus bank statements as
              PDFs or CSVs.
            </p>
          </details>
          <details>
            <summary>How long does the review take?</summary>
            <p>
              About seven business days from when I have your data. You also get two 45-minute
              calls and 30 days of follow-up questions.
            </p>
          </details>
          <details>
            <summary>What does it cost?</summary>
            <p>
              The scope and fee are agreed in writing before any work starts. We&apos;ll talk
              through it after the free call, once I know what your company needs.
            </p>
          </details>
          <details>
            <summary>I mainly need a bookkeeper. Can I book here too?</summary>
            <p>
              Yes. Book the free 15-minute call, tell me what you need, and we will put together an
              ongoing bookkeeping package that fits your company.
            </p>
          </details>
          <details>
            <summary>Can I keep working with you afterwards?</summary>
            <p>
              Yes, if it helps. Some founders add ongoing bookkeeping. Anything beyond the review
              is optional and put together as a customised package for your company.
            </p>
          </details>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
