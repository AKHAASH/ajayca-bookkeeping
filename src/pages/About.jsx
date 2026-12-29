import React from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand, { LINKEDIN_URL } from '../components/CtaBand';
import Testimonial from '../components/Testimonial';

export default function About() {
  usePageMeta({
    title: 'About Ajay | Ajay Bookkeeping & Advisory LLC',
    description:
      'Ajay founded Ajay Bookkeeping & Advisory LLC to give buyers and sellers of smaller US businesses an independent, careful Quality of Earnings review. Ex-PwC, QuickBooks Certified, fund accounting experience.',
    path: '/about',
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="kicker">About</span>
          <h1>Independent, careful and direct.</h1>
          <p className="lead">
            A small firm by design: you work with the person who reviews every number.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <h2>Hi, I&apos;m Ajay.</h2>
            <p>
              I founded Ajay Bookkeeping &amp; Advisory LLC to give buyers and sellers of smaller US
              businesses something they rarely get: an independent, careful look at earnings at a
              scope that fits their deal.
            </p>
            <p>
              I trained at PwC and I&apos;m QuickBooks Certified. Alongside Quality of Earnings work,
              I work on fund accounting for a US private credit fund, including NAV, management fees,
              carried interest, capital calls, distributions, capital activity and rebalancing. That
              means I&apos;m comfortable on both sides of a deal: the business&apos;s earnings and
              the investors&apos; returns.
            </p>
            <p>
              Small business books are often messy. That&apos;s not a reason to skip diligence;
              it&apos;s the reason to do it carefully.
            </p>
            <div className="creds">
              <span>Ex-PwC</span>
              <span>QuickBooks Certified</span>
              <span>Fund accounting experience</span>
            </div>
          </div>
          <div className="photo">
            <img
              src="/assets/ajay.jpg"
              alt="Ajay, founder of Ajay Bookkeeping & Advisory LLC"
              width="700"
              height="700"
              loading="lazy"
            />
            <span className="chip">Ajay &middot; Founder</span>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="head">
            <span className="kicker">How we work</span>
            <h2>Three principles.</h2>
          </div>
          <div className="grid g3">
            <div className="card rv">
              <div className="ico">1</div>
              <h3>Independent</h3>
              <p className="muted">
                We don&apos;t broker deals or take a side on price. Our job is to tell you what the
                records support.
              </p>
            </div>
            <div className="card rv">
              <div className="ico">2</div>
              <h3>Every number tied to source</h3>
              <p className="muted">
                Adjustments are backed by the ledger, bank statements, payroll and tax returns, not
                by the CIM alone.
              </p>
            </div>
            <div className="card rv">
              <div className="ico">3</div>
              <h3>Plain English</h3>
              <p className="muted">
                Findings you can act on: what changes the price, what changes the terms, and what to
                ask before closing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <span className="kicker">The company</span>
            <h2>Ajay Bookkeeping &amp; Advisory LLC</h2>
            <p>
              A US company registered in Sheridan, Wyoming. We work fully remotely with clients
              across the US, on US business hours, using video calls and secure file sharing.
            </p>
          </div>
          <div className="card rv">
            <h3>Get in touch</h3>
            <p className="muted">
              <a href="mailto:AJ@ajaybookkeeping.com">AJ@ajaybookkeeping.com</a>
              <br />
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
            <Link className="btn dark" to="/contact">
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      <Testimonial />
      <CtaBand />
    </>
  );
}
