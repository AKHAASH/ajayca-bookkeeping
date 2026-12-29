import React, { useEffect, useState } from 'react';
import {
  BrowserRouter as Router,
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import HowItWorks from './pages/HowItWorks';
import WhoWeHelp from './pages/WhoWeHelp';
import Resources from './pages/Resources';
import About from './pages/About';
import Contact from './pages/Contact';
import Thanks from './pages/Thanks';
import NotFound from './pages/NotFound';
import { BOOKING_URL, LINKEDIN_URL } from './components/CtaBand';
import './index.css';

function LogoMark() {
  return (
    <span className="mark">
      <svg width="24" height="24" viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M12 46 L27 30 L36 38 L52 18"
          fill="none"
          stroke="#e6c574"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function MainApp() {
  const location = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const menuOpen = openPath === location.pathname;

  // Handle scroll / hash navigation on route change
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 0);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  // Scroll-reveal observer matching v5 site.js behavior
  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || prefersReduced) {
      els.forEach((el) => el.classList.remove('pre'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('pre');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    els.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('pre');
        io.observe(el);
      } else {
        el.classList.remove('pre');
      }
    });

    const fallbackTimer = setTimeout(() => {
      els.forEach((el) => el.classList.remove('pre'));
    }, 4000);

    return () => {
      io.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, [location.pathname]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site">
        <div className="wrap nav">
          <Link className="logo" to="/" aria-label="Ajay Bookkeeping & Advisory LLC home">
            <LogoMark />
            <span className="wm">
              Ajay Bookkeeping<span>&amp; Advisory LLC</span>
            </span>
          </Link>
          <button
            type="button"
            className="burger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setOpenPath(menuOpen ? null : location.pathname)}
          >
            &#9776;
          </button>
          <nav
            className={`menu${menuOpen ? ' open' : ''}`}
            aria-label="Main"
            onClick={() => setOpenPath(null)}
          >
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/how-it-works">How it works</NavLink>
            <NavLink to="/who-we-help">Who we help</NavLink>
            <NavLink to="/resources">Free tools</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink className="btn" to="/contact">
              Request a quote
            </NavLink>
          </nav>
        </div>
      </header>

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/who-we-help" element={<WhoWeHelp />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thanks" element={<Thanks />} />

          {/* Static .html route aliases for compatibility with bookmarks and external links */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/services.html" element={<Navigate to="/services" replace />} />
          <Route path="/how-it-works.html" element={<Navigate to="/how-it-works" replace />} />
          <Route path="/who-we-help.html" element={<Navigate to="/who-we-help" replace />} />
          <Route path="/resources.html" element={<Navigate to="/resources" replace />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
          <Route path="/thanks.html" element={<Navigate to="/thanks" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site">
        <div className="wrap">
          <div className="cols">
            <div>
              <Link
                className="logo"
                style={{ color: '#fff' }}
                to="/"
                aria-label="Ajay Bookkeeping & Advisory LLC home"
              >
                <LogoMark />
                <span className="wm">
                  Ajay Bookkeeping<span>&amp; Advisory LLC</span>
                </span>
              </Link>
              <p>
                Independent Quality of Earnings for buyers and sellers of US businesses with $300K to
                $3M+ EBITDA. Know the real EBITDA before you sign the LOI.
              </p>
            </div>
            <div>
              <h4>Services</h4>
              <Link to="/services#readiness">QoE Readiness Check</Link>
              <Link to="/services#core">Core QoE</Link>
              <Link to="/services#plus">QoE Plus</Link>
              <Link to="/services#sell-side">Sell-side readiness</Link>
              <Link to="/services#fund">Fund accounting</Link>
            </div>
            <div>
              <h4>Learn</h4>
              <Link to="/how-it-works">How it works</Link>
              <Link to="/who-we-help">Who we help</Link>
              <Link to="/resources">Free tools</Link>
              <Link to="/about">About</Link>
            </div>
            <div>
              <h4>Contact</h4>
              <Link to="/contact">Request a quote</Link>
              <a href="mailto:AJ@ajaybookkeeping.com">AJ@ajaybookkeeping.com</a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a 15-minute call
              </a>
            </div>
          </div>
          <div className="bottom">
            <span>
              &copy; <span id="yr">{new Date().getFullYear()}</span> Ajay Bookkeeping &amp; Advisory
              LLC &middot; Sheridan, Wyoming &middot; Working remotely with clients across the US
            </span>
            <span>Reviews of records provided. Not an audit or attest engagement.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function App() {
  return (
    <Router>
      <MainApp />
    </Router>
  );
}

export default App;
