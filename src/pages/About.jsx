import React from 'react';
import usePageMeta from '../hooks/usePageMeta';
import CtaBand from '../components/CtaBand';
import Testimonial from '../components/Testimonial';
import {
  ClockIcon,
  FileTextIcon,
  SearchIcon,
  ShieldCheckIcon,
  UserIcon,
} from '../components/Icons';

export default function About() {
  usePageMeta({
    title: 'About Ajay | Chartered Accountant and SaaS finance advisor | Ajay',
    description:
      'Ajay is a Chartered Accountant (ICAI), ex-PwC and QuickBooks Certified, helping US B2B SaaS founders with books review and runway planning.',
    path: '/about',
  });

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">About</span>
          <h1>About Ajay</h1>
          <p>
            Chartered Accountant, ex-PwC, and a specialist in the finances of small B2B SaaS
            companies.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <h2>Clean numbers. Plain answers. A plan for the cash.</h2>
            <p>
              I&apos;m a Chartered Accountant (ICAI). Before starting Ajay Bookkeeping &amp; Advisory
              LLC, I was a Senior Associate at PwC, where I worked on accounting standards and
              analytical work for large organisations. I&apos;m also QuickBooks Certified (Level 2).
            </p>
            <p>
              I started Ajay Bookkeeping &amp; Advisory because SaaS founders at $500K&ndash;$5M ARR
              often get stuck between a bookkeeper who keeps the records and a full-time CFO they
              can&apos;t yet justify. The gap in between is where cash surprises and diligence
              problems start.
            </p>
            <div className="creds">
              <span>CA (ICAI)</span>
              <span>Ex-PwC Senior Associate</span>
              <span>QuickBooks Certified, Level 2</span>
            </div>
          </div>
          <div className="photo">
            <img
              width="760"
              height="760"
              className="about-photo"
              src="/assets/ajay.jpg"
              alt="Ajay, Chartered Accountant and founder of Ajay Bookkeeping & Advisory"
              loading="lazy"
            />
            <span className="chip">Chartered Accountant &middot; Ex-PwC</span>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <h2>How I work.</h2>
          <div className="grid3">
            <div className="card lift">
              <span className="ico">
                <FileTextIcon />
              </span>
              <h3>Plain English</h3>
              <p>You&apos;ll get findings you can act on, not a stack of jargon.</p>
            </div>
            <div className="card lift">
              <span className="ico">
                <SearchIcon />
              </span>
              <h3>Evidence first</h3>
              <p>
                Every finding points to the data behind it, and I say plainly what I couldn&apos;t
                verify.
              </p>
            </div>
            <div className="card lift">
              <span className="ico">
                <ClockIcon />
              </span>
              <h3>Responsive</h3>
              <p>You&apos;ll hear back within one business day during your engagement.</p>
            </div>
            <div className="card lift">
              <span className="ico">
                <ShieldCheckIcon />
              </span>
              <h3>Honest scope</h3>
              <p>A review of the records provided, not an audit or a guarantee.</p>
            </div>
            <div className="card lift">
              <span className="ico">
                <UserIcon />
              </span>
              <h3>Your bookkeeper stays</h3>
              <p>I make their job clearer with a specific fix list.</p>
            </div>
            <div className="card lift">
              <span className="ico">
                <ClockIcon />
              </span>
              <h3>Fixed timeline</h3>
              <p>
                A clear scope and about seven business days, so you always know what happens next.
              </p>
            </div>
          </div>
          <p style={{ marginTop: 22, color: '#5b6785' }}>
            Ajay Bookkeeping &amp; Advisory LLC, a Wyoming company. Services are delivered remotely.
          </p>
        </div>
      </section>

      <Testimonial light />
      <CtaBand />
    </>
  );
}
