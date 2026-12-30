import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";
import TierCard from "../components/TierCard";
import { TIERS } from "../data/seed";

export default function Services() {
  return (
    <>
      <PageHead title="Services">
        If you already have stamped plans, start with Permit Servicing. If you
        need plans too, look at Full-Service. Consulting is free.
      </PageHead>
      <section className="section">
        <div className="container">
          <div className="tiers">
            {TIERS.map((t) => (
              <TierCard tier={t} key={t.slug} />
            ))}
          </div>

          <div className="callout">
            <strong>What we don&rsquo;t do.</strong> We aren&rsquo;t architects
            or engineers, so we don&rsquo;t stamp drawings. When a job needs
            plans, we bring in our engineering partner and manage that work
            alongside the permit. We only handle building permits right now. We
            don&rsquo;t pull electrical, plumbing, or mechanical permits
            separately.
          </div>

          <div className="btn-row">
            <Link to="/start" className="btn btn--primary">
              Start a project
            </Link>
            <Link to="/contact" className="btn btn--ghost">
              Not sure which? Ask us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
