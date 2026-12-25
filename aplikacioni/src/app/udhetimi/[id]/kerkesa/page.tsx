import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { gjejUdhetimin } from "@/lib/udhetimet";

export const metadata = { title: "Kërkesa në pritje" };

export default async function Kerkesa({ params }: PageProps<"/udhetimi/[id]/kerkesa">) {
  const { id } = await params;
  const udhetimi = gjejUdhetimin(id);

  if (!udhetimi) {
    notFound();
  }
  if (udhetimi.vende === 0) {
    redirect(`/udhetimi/${id}`);
  }

  return (
    <>
      <h1>Kërkesa</h1>
      <section className="panel pending-panel" aria-labelledby="statusi">
        <span className="status-clock" aria-hidden="true" />
        <h2 id="statusi">Në pritje</h2>
        <p className="pending-route">{udhetimi.nisja} → {udhetimi.destinacioni}</p>
        <p className="simulation-note">Simulim. Asnjë kërkesë nuk është dërguar.</p>
        <Link className="action action-primary" href="/">Kthehu te lista</Link>
      </section>
    </>
  );
}
