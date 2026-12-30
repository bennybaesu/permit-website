import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";
import { BUSINESS } from "../data/business";
import { JURISDICTIONS } from "../data/seed";
import { submitIntake } from "../lib/store";

type Path = null | "pro" | "owner";

export default function Start() {
  const [path, setPath] = useState<Path>(null);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true);
    setFailed(false);
    try {
      await submitIntake(form);
      setSent(true);
      window.scrollTo(0, 0);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <section className="section">
        <div className="container container--narrow">
          <div className="saved">
            Thanks. That&rsquo;s everything we need to get started.
          </div>
          <h1>We&rsquo;ll confirm the jurisdiction and get back to you</h1>
          <p className="lead">
            You&rsquo;ll get a project number by email, and you can use it to
            check your status without an account.
          </p>
          <Link to="/" className="btn btn--ghost">
            Back to home
          </Link>
        </div>
      </section>
    );
  }

  if (!path) {
    return (
      <>
        <PageHead title="Who&rsquo;s pulling the permit?" narrow>
          The documents are different for each, so pick one and we&rsquo;ll only
          ask for what applies to you.
        </PageHead>
        <section className="section section--overlap">
          <div className="container container--narrow">
            <div className="grid grid--2">
              <article className="card card--tier">
                <h3>Licensed professional</h3>
                <p style={{ fontSize: 15 }}>
                  A contractor, architect, engineer, or plan firm pulling under
                  a license.
                </p>
                <ul>
                  <li>CSLB license number and classification</li>
                  <li>Workers&rsquo; comp certificate</li>
                  <li>Business license for the jurisdiction</li>
                </ul>
                <button
                  className="btn btn--primary"
                  onClick={() => setPath("pro")}
                >
                  Continue as a professional
                </button>
              </article>

              <article className="card card--tier">
                <h3>Owner&ndash;builder</h3>
                <p style={{ fontSize: 15 }}>
                  A property owner pulling the permit in their own name.
                </p>
                <ul>
                  <li>Proof of ownership</li>
                  <li>Owner&ndash;builder declaration</li>
                  <li>Notarized authorization for us to act as your agent</li>
                </ul>
                <button
                  className="btn btn--primary"
                  onClick={() => setPath("owner")}
                >
                  Continue as an owner
                </button>
              </article>
            </div>
          </div>
        </section>
      </>
    );
  }

  const pro = path === "pro";

  return (
    <section className="section">
      <div className="container container--narrow">
        <button
          className="btn--link"
          onClick={() => {
            setPath(null);
            setFailed(false);
          }}
        >
          ← Change path
        </button>
        <h1 style={{ marginTop: 14 }}>
          {pro ? "Licensed professional" : "Owner–builder"} intake
        </h1>
        <p className="lead" style={{ marginBottom: 28 }}>
          This covers what the agency will ask for, so we don&rsquo;t have to
          stop and ask you during review.
        </p>

        <form className="lookup" onSubmit={submit}>
          <input
            type="hidden"
            name="applicant"
            value={pro ? "Licensed professional" : "Owner-builder"}
          />
          <input type="hidden" name="bot-field" />
          <h3>Project</h3>
          <div className="field">
            <label htmlFor="addr">Property address</label>
            <input
              id="addr"
              name="property-address"
              required
              placeholder="Street address"
            />
          </div>
          <div className="row">
            <div className="field">
              <label htmlFor="city">City</label>
              <input id="city" name="city" required />
            </div>
            <div className="field">
              <label htmlFor="zip">ZIP</label>
              <input id="zip" name="zip" required />
            </div>
          </div>
          <div className="field">
            <label htmlFor="jur">Jurisdiction (if you know it)</label>
            <select id="jur" name="jurisdiction" defaultValue="Not sure">
              <option value="Not sure">Not sure, please confirm for me</option>
              {JURISDICTIONS.map((j) => (
                <option key={j.slug} value={j.name}>
                  {j.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="scope">Scope of work</label>
            <textarea
              id="scope"
              name="scope-of-work"
              required
              placeholder="Replace fire-damaged roof structure and rebuild rear bedroom to original footprint."
            />
          </div>
          <div className="row">
            <div className="field">
              <label htmlFor="val">Estimated job value</label>
              <input id="val" name="estimated-job-value" placeholder="$" />
            </div>
            <div className="field">
              <label htmlFor="plans">Do you have stamped plans?</label>
              <select
                id="plans"
                name="stamped-plans"
                defaultValue="No, needs drawings"
              >
                <option value="Yes, ready to submit">Yes, ready to submit</option>
                <option value="In progress">In progress</option>
                <option value="No, needs drawings">No, we need drawings</option>
              </select>
            </div>
          </div>

          <h3 style={{ marginTop: 26 }}>
            {pro ? "License information" : "Ownership"}
          </h3>
          {pro ? (
            <>
              <div className="row">
                <div className="field">
                  <label htmlFor="cslb">CSLB license number</label>
                  <input id="cslb" name="cslb-license-number" required />
                </div>
                <div className="field">
                  <label htmlFor="class">Classification</label>
                  <input
                    id="class"
                    name="license-classification"
                    placeholder="B, C-39, etc."
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="wc">Workers&rsquo; comp policy number</label>
                <input id="wc" name="workers-comp-policy" />
              </div>
            </>
          ) : (
            <>
              <div className="field">
                <label htmlFor="own">Name as it appears on title</label>
                <input id="own" name="name-on-title" required />
              </div>
              <div className="field">
                <label htmlFor="occ">Is this your primary residence?</label>
                <select id="occ" name="primary-residence" defaultValue="Yes">
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </>
          )}

          <h3 style={{ marginTop: 26 }}>Contact</h3>
          <div className="row">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" required />
            </div>
            <div className="field">
              <label htmlFor="co">Company</label>
              <input id="co" name="company" />
            </div>
          </div>
          <div className="row">
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" type="tel" required />
            </div>
          </div>

          <div className="field">
            <label
              htmlFor="sms"
              style={{
                display: "flex",
                gap: 10,
                textTransform: "none",
                letterSpacing: 0,
                fontSize: 14,
                fontFamily: "var(--body)",
              }}
            >
              <input
                id="sms"
                name="text-updates"
                value="Yes, agreed to receive texts"
                type="checkbox"
                style={{ width: "auto", marginTop: 3 }}
              />
              <span>
                Text me updates about this project. You agree to receive text
                messages about your project, including status updates and
                document requests. Consent is not required to use our services.
                Message frequency varies; message and data rates may apply.
                Reply STOP to unsubscribe.
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="btn btn--primary"
            aria-disabled={sending}
          >
            {sending ? "Sending project" : "Submit project"}
          </button>

          {failed && (
            <div className="error" role="alert">
              Your project didn&rsquo;t send. What you entered is still here.
              Check your connection and try again, or email us at{" "}
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
