import Link from "next/link";

export default function UdhetimiNukUGjet() {
  return (
    <>
      <h1>Udhëtimi nuk u gjet</h1>
      <section className="panel message-panel" aria-label="Udhëtim i padisponueshëm">
        <p>Zgjidh një udhëtim nga lista për të parë detajet.</p>
        <Link className="action action-primary" href="/">Kthehu te lista</Link>
      </section>
    </>
  );
}
