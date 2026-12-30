import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";

interface Step {
  n: number;
  t: string;
  d: string;
}

const BEFORE: Step[] = [
  {
    n: 1,
    t: "Intake",
    d: "We use the parcel, not the mailing address, to confirm who issues the permit. A property inside city limits doesn’t always get its permit from the city.",
  },
  {
    n: 2,
    t: "Information",
    d: "We collect what the agency will ask for, such as the owner authorization, contractor license, and scope letter, so we don’t have to stop and ask you for it during review.",
  },
  {
    n: 3,
    t: "Submittal",
    d: "We check the package against the agency’s own list before we submit it. An incomplete application can be sent back before review even begins.",
  },
];

const LOOP: Step[] = [
  {
    n: 4,
    t: "Plan check",
    d: "Building, fire, planning, and public works review the plans at the same time, but each has its own queue and they finish at different times. If a job looks stalled, it’s often waiting on one of them.",
  },
  {
    n: 5,
    t: "Corrections",
    d: "The agency returns comments. Your engineer makes the corrections and we resubmit the plans, which restarts the review. Two rounds is normal, and some jobs take four.",
  },
];

const AFTER: Step[] = [
  {
    n: 6,
    t: "Issuance",
    d: "Fees are paid, any remaining clearances are closed out, and the permit card is released to the job site.",
  },
];

function Steps({ steps }: { steps: Step[] }) {
  return (
    <>
      {steps.map((s) => (
        <li className="proc" key={s.n} value={s.n}>
          <span className="proc__n" aria-hidden="true">
            {s.n}
          </span>
          <div>
            <h2>{s.t}</h2>
            <p>{s.d}</p>
          </div>
        </li>
      ))}
    </>
  );
}

export default function Process() {
  return (
    <>
      <PageHead title="How permitting works" narrow>
        These are the steps a building permit goes through, including the one
        that can send it back.
      </PageHead>

      <section className="section section--studio">
        <div className="container container--narrow">
          <ol className="procs">
            <Steps steps={BEFORE} />
          </ol>
          <div className="procs__loop">
            <p className="procs__tag">These two steps can repeat</p>
            <ol className="procs" start={4}>
              <Steps steps={LOOP} />
            </ol>
          </div>
          <ol className="procs" start={6}>
            <Steps steps={AFTER} />
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Why your job can go backwards</h2>
          <p>
            Each round of corrections sends the plans back into review, and the
            review starts over. It can happen more than once on an ordinary job.
          </p>
          <p>
            Our tracker shows which correction round you&rsquo;re on and which
            departments still have comments, so you can see why a job moved
            back a step.
          </p>
          <div className="btn-row">
            <Link to="/track" className="btn btn--blue">
              Check a project&rsquo;s status
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
