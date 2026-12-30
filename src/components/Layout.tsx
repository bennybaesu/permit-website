import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import { BUSINESS } from "../data/business";
import { COUNTIES } from "../data/counties";

const LINKS = [
  { to: "/services", label: "Services" },
  { to: "/jurisdictions", label: "Where we file" },
  { to: "/process", label: "How permitting works" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  // Collapse the mobile menu whenever the route changes.
  const close = () => setOpen(false);

  return (
    <header className={open ? "nav open" : "nav"}>
      <div className="nav__inner">
        <Link to="/" className="brand" onClick={close}>
          SOCAL<span>·</span>PERMIT
        </Link>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav className="nav__links">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={close}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__cta">
          <Link
            to="/track"
            onClick={close}
            className={
              loc.pathname === "/track"
                ? "btn btn--blue btn--sm"
                : "btn btn--ghost btn--sm"
            }
          >
            Track a project
          </Link>
          <Link to="/start" onClick={close} className="btn btn--primary btn--sm">
            Start a project
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <h4 className="footer__brand">{BUSINESS.name}</h4>
            <p style={{ margin: 0 }}>
              Building permits for contractors, plan and engineering firms,
              and homeowners across Southern California.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li>
                <Link to="/services">All services</Link>
              </li>
              <li>
                <Link to="/services">Permit Servicing</Link>
              </li>
              <li>
                <Link to="/services">Full-Service</Link>
              </li>
              <li>
                <Link to="/services">Consulting &amp; Feasibility</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Where we file</h4>
            <ul>
              {COUNTIES.map((c) => (
                <li key={c.slug}>{c.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Clients</h4>
            <ul>
              <li>
                <Link to="/track">Track a project</Link>
              </li>
              <li>
                <Link to="/start">Start a project</Link>
              </li>
              <li>
                <Link to="/process">How permitting works</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__base">
          © {new Date().getFullYear()} {BUSINESS.name}. Demo site.
          Legal pages are still needed before going live.
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const navType = useNavigationType();

  // New pages open at the top. Back and forward keep the browser's position.
  useEffect(() => {
    if (navType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navType]);

  return (
    <div className="shell">
      <Nav />
      <main key={pathname}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
