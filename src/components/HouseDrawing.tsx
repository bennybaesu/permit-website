import type { CSSProperties } from "react";

/**
 * The hero picture: a front elevation that drafts itself, gets stamped, then
 * starts turning into the finished house. All timing lives in styles.css.
 * `n` is the order each line is drawn in.
 */
const LINES: { d: string; n: number; faint?: boolean }[] = [
  { d: "M0 372C90 330 150 318 232 330S420 268 520 282S660 322 720 306", n: 0, faint: true },
  { d: "M20 430H700", n: 0 },
  { d: "M110 430V256M430 430V256", n: 1 },
  { d: "M78 262L270 128L462 262L452 274L270 147L88 274Z", n: 2 },
  { d: "M344 178V112H378V203", n: 3 },
  { d: "M338 112H384V102H338Z", n: 3 },
  { d: "M630 430V296M430 296H630", n: 3 },
  { d: "M452 256L476 226H594L652 296H462", n: 4 },
  { d: "M252 210A18 18 0 0 1 288 210V232H252Z", n: 5 },
  { d: "M140 306H222V376H140ZM181 306V376M140 341H222", n: 5 },
  { d: "M322 306H404V376H322ZM363 306V376M322 341H404", n: 6 },
  { d: "M246 430V322A26 26 0 0 1 298 322V430", n: 6 },
  { d: "M232 430V422H312V430", n: 7 },
  { d: "M458 430V332H606V430M458 356H606M458 381H606M458 406H606", n: 7 },
  { d: "M110 458V480M430 458V480M630 458V480M110 470H630", n: 8, faint: true },
  { d: "M672 128H694M672 430H694M684 128V430", n: 8, faint: true },
];

export default function HouseDrawing() {
  return (
    <div className="house" aria-hidden="true">
      <svg className="house__lines" viewBox="0 0 720 500">
        {LINES.map((l) => (
          <path
            key={l.d}
            d={l.d}
            pathLength={1}
            className={l.faint ? "faint" : undefined}
            style={{ "--n": l.n } as CSSProperties}
          />
        ))}
        <g className="house__dims">
          <text x="270" y="490">20&prime;-0&Prime;</text>
          <text x="530" y="490">12&prime;-6&Prime;</text>
          <text x="706" y="280" transform="rotate(-90 706 280)">18&prime;-10&Prime;</text>
        </g>
      </svg>

      {/* The built version sits exactly on top and is wiped in from the left. */}
      <svg className="house__built" viewBox="0 0 720 500">
        <path fill="var(--sage)" d="M20 430C44 404 74 400 110 412V430Z" />
        <path fill="var(--concrete)" d="M344 203V112H378V203ZM338 102H384V112H338Z" />
        <path fill="var(--concrete)" d="M430 296H630V430H430Z" />
        <path fill="var(--paper)" d="M110 262L270 147L430 262V430H110Z" />
        <path fill="var(--concrete)" d="M110 258L270 147L430 258V280L270 168L110 280Z" />
        <path fill="var(--terracotta)" d="M78 262L270 128L462 262L452 274L270 147L88 274Z" />
        <path fill="var(--terracotta)" d="M452 256L476 226H594L652 296H462Z" />
        <path fill="var(--blueprint)" d="M252 210A18 18 0 0 1 288 210V232H252Z" />
        <path fill="var(--studio)" d="M134 300H228V382H134ZM316 300H410V382H316Z" />
        <path fill="var(--blueprint-deep)" d="M140 306H222V376H140ZM322 306H404V376H322Z" />
        <path fill="var(--blueprint)" d="M140 306H190L150 376H140ZM322 306H372L332 376H322Z" />
        <path stroke="var(--studio)" strokeWidth="4" d="M181 306V376M140 341H222M363 306V376M322 341H404" />
        <path fill="var(--studio)" d="M240 430V322A32 32 0 0 1 304 322V430Z" />
        <path fill="var(--charcoal)" d="M246 430V322A26 26 0 0 1 298 322V430Z" />
        <circle cx="289" cy="374" r="3" fill="var(--terracotta)" />
        <path fill="var(--concrete)" d="M232 422H312V430H232Z" />
        <path fill="var(--studio)" d="M458 332H606V430H458Z" />
        <path stroke="var(--concrete)" strokeWidth="2" d="M458 356H606M458 381H606M458 406H606" />
        <path stroke="var(--charcoal)" strokeWidth="3" d="M20 430H700" />
      </svg>

      <div className="house__stamp">Permit issued</div>
    </div>
  );
}
