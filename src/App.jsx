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
import Resources from './pages/Resources';
import About from './pages/About';
import Contact from './pages/Contact';
import Thanks from './pages/Thanks';
import NotFound from './pages/NotFound';
import { BOOKING_URL } from './components/CtaBand';
import './index.css';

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

  // Scroll-reveal observer matching original site.js behavior
  useEffect(() => {
    const els = document.querySelectorAll('.card, .stepcard, .stats > div, .dash');
    if (!('IntersectionObserver' in window)) {
      return undefined;
    }

    document.documentElement.classList.add('js');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    els.forEach((el) => {
      el.classList.remove('in');
      io.observe(el);
    });

    return () => io.disconnect();
  }, [location.pathname]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site">
        <div className="wrap nav">
          <Link className="logo" to="/">
            <span className="mark">A</span>
            <i className="wm">
              Ajay Bookkeeping
              <br />
              <span>&amp; Advisory LLC</span>
            </i>
          </Link>
          <button
            type="button"
            className="burger"
            aria-label="Menu"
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
            <NavLink to="/resources">Resources</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <a className="btn sm" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Free 15-min call
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thanks" element={<Thanks />} />

          {/* Static .html route aliases for compatibility with sitemap and external links */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/services.html" element={<Navigate to="/services" replace />} />
          <Route path="/how-it-works.html" element={<Navigate to="/how-it-works" replace />} />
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
              <div className="logo" style={{ color: '#fff' }}>
                <span className="mark">A</span>
                <i className="wm">
                  Ajay Bookkeeping
                  <br />
                  <span>&amp; Advisory LLC</span>
                </i>
              </div>
              <p>Books review, runway planning and CFO-style support for US B2B SaaS founders.</p>
            </div>
            <div>
              <h4>Services</h4>
              <Link to="/services">Books Review</Link>
              <Link to="/services#runway">Runway Plan</Link>
              <Link to="/services#monthly">Ongoing support</Link>
            </div>
            <div>
              <h4>Learn</h4>
              <Link to="/how-it-works">How it works</Link>
              <Link to="/resources">Free resources</Link>
              <Link to="/about">About Ajay</Link>
            </div>
            <div>
              <h4>Talk</h4>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a free call
              </a>
              <a href="mailto:AJ@ajaybookkeeping.com">AJ@ajaybookkeeping.com</a>
            </div>
          </div>
          <div className="fine">
            &copy; <span id="yr">{new Date().getFullYear()}</span> Ajay Bookkeeping &amp; Advisory
            LLC.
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
