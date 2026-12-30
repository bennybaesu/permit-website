import { useEffect, useRef, useState } from "react";
import type { Court } from "../types";

interface Step {
  court: Exclude<Court, "done">;
  title: string;
  copy: string;
  headline: string;
  note: string;
  departments?: { name: string; state: "approved" | "review" | "queued"; label: string }[];
  round?: string;
}

const STEPS: Step[] = [
  {
    court: "you",
    title: "Waiting on you",
    copy: "If we need something from you, you’ll know exactly what it is and when we need it.",
    headline: "We need a signed owner authorization.",
    note: "We can resubmit as soon as we have it.",
    round: "Correction round 1",
  },
  {
    court: "city",
    title: "Waiting on the agency",
    copy: "You’ll know every department reviewing it right now, and how long each has had it.",
    headline: "The county has your plans.",
    note: "Nothing is needed from you right now.",
    departments: [
      { name: "Building", state: "review", label: "In review" },
      { name: "Fire", state: "approved", label: "Approved" },
      { name: "Planning", state: "approved", label: "Approved" },
      { name: "Public Works", state: "queued", label: "Queued" },
    ],
  },
  {
    court: "us",
    title: "We’re on it",
    copy: "When the next step is ours, you’ll know what we’re working on and what comes next. We stay on top of the process so you don’t have to.",
    headline: "We’re resubmitting your corrected plans.",
    note: "Your engineer finished the corrections. Next, the plans go back to the agency.",
    round: "Correction round 2",
  },
];

/** A cut-down version of the real status card, filled with example content. */
function Sample({ step }: { step: Step }) {
  return (
    <div className="sample" aria-hidden="true" key={step.court}>
      <div className="sample__head">
        <span className="sample__loc">RC-0000</span>
        <span>Example status</span>
      </div>
      <div className={`court court--${step.court}`}>
        <div className="court__tag">{step.title}</div>
        <p className="court__line">{step.headline}</p>
        <p className="court__note">{step.note}</p>
      </div>
      {step.departments && (
        <div className="sample__body">
          {step.departments.map((d) => (
            <div className="dept" key={d.name}>
              <span>{d.name}</span>
              <span className={`pill pill--${d.state}`}>{d.label}</span>
            </div>
          ))}
        </div>
      )}
      {step.round && (
        <div className="sample__body">
          <div className="dept">
            <span>Corrections</span>
            <span className="pill pill--comments">{step.round}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * The three ball-in-court states. On wide screens the example card stays put
 * and changes as each step scrolls past; on phones each step carries its own.
 */
export default function CourtSteps() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(items.indexOf(e.target));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="steps">
      <ol className="steps__list" ref={list}>
        {STEPS.map((s, i) => (
          <li
            key={s.court}
            className={`step step--${s.court}${i === active ? " step--on" : ""}`}
          >
            <h3>{s.title}</h3>
            <p>{s.copy}</p>
            <Sample step={s} />
          </li>
        ))}
      </ol>
      <div className="steps__stage">
        <Sample step={STEPS[active]} key={active} />
      </div>
    </div>
  );
}
