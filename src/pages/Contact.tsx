import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";
import { BUSINESS } from "../data/business";

export default function Contact() {
  return (
    <>
      <PageHead title="Contact us" narrow>
        Email us with a question about your project, or about permits in
        general.
      </PageHead>
      <section className="section">
        <div className="container container--narrow">
          <dl className="spec">
            <div className="spec__row">
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${BUSINESS.email}`}>
                  {BUSINESS.email}
                </a>
              </dd>
            </div>
            <div className="spec__row">
              <dt>Service area</dt>
              <dd>Southern California</dd>
            </div>
          </dl>

          <div className="btn-row">
            <Link to="/start" className="btn btn--primary">
              Start a project
            </Link>
            <Link to="/track" className="btn btn--ghost">
              Track a project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
