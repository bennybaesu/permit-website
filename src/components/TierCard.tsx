import type { ServiceTier } from "../types";

/** Highlights a reference to the Permit Servicing tier in its title color. */
function renderInclude(text: string) {
  const marker = "Permit Servicing";
  const idx = text.indexOf(marker);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <strong className="tier__ref">{marker}</strong>
      {text.slice(idx + marker.length)}
    </>
  );
}

export default function TierCard({
  tier,
  limit,
}: {
  tier: ServiceTier;
  limit?: number;
}) {
  return (
    <article className="tier">
      <h3>{tier.name}</h3>
      <p className="tier__pitch">{tier.pitch}</p>
      <ul>
        {tier.includes.slice(0, limit).map((i) => (
          <li key={i}>{renderInclude(i)}</li>
        ))}
      </ul>
      <p className="tier__fit">
        <strong>Good fit if</strong> {tier.goodFitIf}
      </p>
    </article>
  );
}
