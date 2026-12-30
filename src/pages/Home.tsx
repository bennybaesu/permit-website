import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourtSteps from "../components/CourtSteps";
import HouseDrawing from "../components/HouseDrawing";
import TierCard from "../components/TierCard";
import { BUSINESS } from "../data/business";
import { COUNTIES, NEIGHBORS } from "../data/counties";
import { TIERS } from "../data/seed";

// The opening plays once per visit, not every time someone returns to Home.
let introPlayed = false;

const AUDIENCES = [
  {
    name: "Contractors",
    copy: "Restoration, repairs, remodels, and ground-up builds.",
  },
  {
    name: "Plan & Engineering Firms",
    copy: "We file your plans, send any corrections back to you, and follow up until the permit is issued.",
  },
  {
    name: "Homeowners",
    copy: "Building new or rebuilding, we’ll walk you through it from start to finish.",
  },
];

export default function Home() {
  const [intro, setIntro] = useState(() => !introPlayed);

  // Anyone who scrolls, taps or types is done watching: jump to the end.
  useEffect(() => {
    introPlayed = true;
    if (!intro) return;
    const skip = () => setIntro(false);
    const events = ["wheel", "touchmove", "pointerdown", "keydown"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, skip));
  }, [intro]);

  return (
    <>
      <section className={intro ? "hero hero--intro" : "hero"}>
        <div className="container hero__grid">
          <div className="hero__text">
            <p className="hero__kicker">Building permits in Southern California</p>
            <h1>From submittal to approval, we keep things moving.</h1>
            <p className="lead">
              Permitting takes time. Chasing it down doesn&rsquo;t have to
              take yours. We handle submittals, corrections, and agency
              follow-ups while keeping you updated from start to finish.
            </p>
            <div className="btn-row">
              <Link to="/start" className="btn btn--primary">
                Start a project
              </Link>
            </div>
            <p className="hero__email">
              Or email{" "}
              <a href={`mailto:${BUSINESS.email}`}>
                {BUSINESS.email}
              </a>
            </p>
          </div>
          <HouseDrawing />
        </div>

        <aside className="hero__track">
          <div className="container">
            <div>
              <h2>Already have a project number?</h2>
              <p>
                Enter it with the last name on the job to see its status. You
                don&rsquo;t need an account.
              </p>
            </div>
            <Link to="/track" className="btn btn--onDark">
              Check status
            </Link>
          </div>
        </aside>
      </section>

      {/* The differentiator, shown rather than described */}
      <section className="section section--dark section--steps">
        <div className="container">
          <h2>You&rsquo;ll always know where your permit stands.</h2>
          <p className="lead">
            Permitting can take time. That doesn&rsquo;t mean you should be
            left wondering what&rsquo;s happening. Every job we manage has a
            clear status, a clear next step, and dates attached—so you
            always know where things stand.
          </p>
          <CourtSteps />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Three ways to work with us</h2>
          <div className="tiers rise">
            {TIERS.map((t) => (
              <TierCard tier={t} limit={4} key={t.slug} />
            ))}
          </div>
          <div className="btn-row">
            <Link to="/services" className="btn btn--blue">
              Compare all services
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--studio">
        <div className="container">
          <h2>Who we work with</h2>
          <dl className="who">
            {AUDIENCES.map((a) => (
              <div className="who__row rise" key={a.name}>
                <dt>{a.name}</dt>
                <dd>{a.copy}</dd>
              </div>
            ))}
          </dl>
          <p className="muted">
            Don&rsquo;t see your line of work? If your project needs a building
            permit, <Link to="/contact">ask us</Link>.
          </p>
        </div>
      </section>

      <section className="section section--map">
        <div className="container map">
          <div>
            <h2>Where we file</h2>
            <p className="lead">
              Each county handles permits its own way, so we start by
              confirming who issues yours.
            </p>
            <ul className="map__list">
              {COUNTIES.map((c) => (
                <li key={c.slug}>{c.name}</li>
              ))}
            </ul>
            <p className="muted">
              We&rsquo;re based in Southern California, and we&rsquo;re willing
              to work outside it. <Link to="/contact">Ask us</Link> about your
              location.
            </p>
          </div>
          <svg className="map__svg" viewBox="0 0 720 570" aria-hidden="true">
            <defs>
              <linearGradient id="map-fade">
                <stop offset="0" stopColor="#000" />
                <stop offset="0.25" stopColor="#fff" />
              </linearGradient>
              <mask id="map-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="570">
                <rect width="720" height="570" fill="url(#map-fade)" />
              </mask>
            </defs>
            <g mask="url(#map-mask)">
              {NEIGHBORS.map((d) => (
                <path key={d} d={d} className="map__near" />
              ))}
            </g>
            {COUNTIES.map((c) => (
              <path key={c.slug} d={c.d} className="map__county" />
            ))}
            {COUNTIES.map((c) => (
              <text
                key={c.slug}
                x={c.x}
                y={c.y}
                className={c.slug === "orange" ? "map__out" : undefined}
              >
                {c.name.replace(" County", "")}
              </text>
            ))}
          </svg>
        </div>
      </section>

      <section className="section section--blue section--cta">
        <div className="container">
          <h2>Ready to get your permit moving?</h2>
          <p className="lead">
            Tell us your permitting needs and get started today.
          </p>
          <div className="btn-row">
            <Link to="/start" className="btn btn--primary">
              Start a project
            </Link>
            <Link to="/contact" className="btn btn--onDark">
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
