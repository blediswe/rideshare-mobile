import GabimDatabaze from "@/components/GabimDatabaze";
import Hyrja from "@/components/Hyrja";
import KerkesatEShoferit from "@/components/KerkesatEShoferit";
import { idNgaSesioni, merrKonfiguriminAuth } from "@/lib/auth";
import { lexoProfilin, lexoUdhetimetEPronarit } from "@/lib/lejet";
import { ruajOren } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Paneli im" };

const mesazhet = new Map([
  ["hyr", "Hyr me GitHub për të ndryshuar orën e nisjes."],
  ["ndaluar", "Nuk ke leje për këtë udhëtim."],
  ["fushe", "Zgjidh një udhëtim dhe jep një orë të vlefshme."],
  ["databaza", "Ora nuk u ruajt. Kontrollo lidhjen dhe provo përsëri."],
  ["ruajtur", "Ora e nisjes u ruajt."],
]);

export default async function Paneli({ searchParams }: PageProps<"/panel">) {
  const { m, error } = await searchParams;
  const konfigurimi = merrKonfiguriminAuth();
  if (!konfigurimi) {
    return (
      <>
        <h1>Paneli im</h1>
        <p className="panel">Hyrja me GitHub kërkon konfigurim.</p>
      </>
    );
  }

  const githubId = await idNgaSesioni(konfigurimi);
  let profili = null;
  let udhetimet: Awaited<ReturnType<typeof lexoUdhetimetEPronarit>> = [];
  try {
    if (githubId) {
      profili = await lexoProfilin(githubId);
      if (profili?.roli === "shofer") {
        udhetimet = await lexoUdhetimetEPronarit(githubId);
      }
    }
  } catch {
    return <GabimDatabaze />;
  }

  const mesazhi = typeof m === "string" ? mesazhet.get(m) : undefined;

  return (
    <>
      <h1>Paneli im</h1>
      <div className="panel-stack">
        {error && <p className="panel" role="alert">Hyrja nuk u krye. Provo përsëri.</p>}
        {mesazhi && <p className="panel" role="status">{mesazhi}</p>}
        <section className="panel panel-stack" aria-label="Llogaria">
          {profili && (
            <div>
              <p><strong>{profili.emri}</strong></p>
              <p>Roli: {profili.roli === "shofer" ? "Shofer" : "Pasagjer"}</p>
              <p>ID e GitHub: <code>{githubId}</code></p>
            </div>
          )}
          {githubId && !profili && <p>Profili mungon. Dil dhe hyr përsëri.</p>}
          <Hyrja brenda={Boolean(githubId)} />
        </section>
        {profili?.roli === "shofer" && (
          <section className="panel-stack" aria-labelledby="udhetimet-e-mia">
            <h2 id="udhetimet-e-mia">Udhëtimet e mia</h2>
            {udhetimet.length === 0 && <p className="panel">Nuk ke udhëtime të caktuara.</p>}
            {udhetimet.map((udhetimi) => (
              <form key={udhetimi.id} action={ruajOren} className="panel panel-stack driver-form">
                <h3>{udhetimi.nisja} → {udhetimi.destinacioni}</h3>
                <input type="hidden" name="id" value={udhetimi.id} />
                <label htmlFor={`ora-${udhetimi.id}`}>Ora e nisjes</label>
                <input id={`ora-${udhetimi.id}`} type="time" name="ora" defaultValue={udhetimi.ora} required />
                <button className="action action-primary" type="submit">Ruaj orën</button>
              </form>
            ))}
          </section>
        )}
        {profili?.roli === "shofer" && <KerkesatEShoferit />}
      </div>
    </>
  );
}
