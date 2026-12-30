import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";

export default function About() {
  return (
    <>
      <PageHead title="About us" narrow>
        We started out handling permits inside a family engineering practice:
        fire rebuilds, repairs, and additions for small contractors. Now we do
        the same work for anyone who needs it.
      </PageHead>
      <section className="section">
        <div className="container container--narrow">
          <h2>How we work</h2>
          <p>
            There are two of us, so the people you talk to at the start are the
            same people who file your permit and follow up on it.
          </p>
          <h2>What we don&rsquo;t do</h2>
          <p>
            We don&rsquo;t stamp drawings. That takes a licensed architect or
            engineer, and we bring in our engineering partner when a job needs
            one.
          </p>
          <div className="callout">
            <strong>Replace this page.</strong> Add your names, a photo, and how
            you got into permitting. Check that the text above is accurate
            before this goes live.
          </div>
          <div className="btn-row">
            <Link to="/start" className="btn btn--primary">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
