import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";
import { JURISDICTIONS } from "../data/seed";

export default function Jurisdictions() {
  const counties = Array.from(new Set(JURISDICTIONS.map((j) => j.county)));

  return (
    <>
      <PageHead title="Where we file">
        We file across Southern California. These are some of the places we
        submit to. If yours isn&rsquo;t listed, ask us.
      </PageHead>
      <section className="section">
        <div className="container">
          {counties.map((county) => (
            <div key={county} style={{ marginBottom: 34 }}>
              <h2 style={{ fontSize: 22 }}>{county}</h2>
              <table className="jtable">
                <thead>
                  <tr>
                    <th>Jurisdiction</th>
                    <th>Permits issued by</th>
                  </tr>
                </thead>
                <tbody>
                  {JURISDICTIONS.filter((j) => j.county === county).map((j) => (
                    <tr key={j.slug}>
                      <td>
                        <Link to={`/jurisdictions/${j.slug}`}>{j.name}</Link>
                      </td>
                      <td>{j.issuedBy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

          <div className="callout">
            <strong>
              Being inside a city doesn&rsquo;t always mean the city issues the
              permit.
            </strong>{" "}
            Some cities contract building and safety out to the county or to a
            third-party firm. We check the parcel before we file.
          </div>
        </div>
      </section>
    </>
  );
}
