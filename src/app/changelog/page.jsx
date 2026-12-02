import PageHeading from "@/components/PageHeading";
import site from "@/data/site.json";
import Link from "next/link";
export const metadata = { title: "Historique des versions" };
export default function Changelog() {
  const releases = [
    ...(site.version
      ? [
          {
            version: site.version,
            date: site.releaseDate,
            notes: site.releaseNotes,
          },
        ]
      : []),
    ...site.archive,
  ];
  return (
    <div className="shell inner-page">
      <PageHeading
        label="Versions"
        title="Quoi de neuf ?"
        description="Retrouvez l’historique des publications de CashPocket."
      />
      {releases.length ? (
        <div className="grid gap-5">
          {releases.map((r, i) => (
            <article className="card prose-card" key={`${r.version}-${i}`}>
              <h2>Version {r.version}</h2>
              {r.date && <p className="muted">{r.date}</p>}
              {r.notes?.length ? (
                <ul>
                  {r.notes.map((n, j) => (
                    <li key={j}>{n}</li>
                  ))}
                </ul>
              ) : (
                <p>Aucune note de publication renseignée.</p>
              )}
              {i === 0 && site.version && (
                <Link className="text-action" href="/download/">
                  Télécharger →
                </Link>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="card prose-card">
          <h2>Aucune version annoncée</h2>
          <p>
            Les notes de version apparaîtront ici après la première publication
            renseignée.
          </p>
          <Link className="text-action" href="/download/">
            Voir les téléchargements →
          </Link>
        </div>
      )}
    </div>
  );
}
