import Vendtakimi from "@/components/Vendtakimi";

export const metadata = { title: "Prova e vendtakimit" };

export default function ProvaEVendtakimit() {
  return (
    <>
      <h1>Detajet e udhëtimit</h1>
      <section className="panel" aria-labelledby="rruga">
        <h2 id="rruga">Ferizaj → AAB</h2>
        <dl className="ride-details">
          <div>
            <dt>Shoferi</dt>
            <dd>Dritoni</dd>
          </div>
          <div>
            <dt>Ora e nisjes</dt>
            <dd><time dateTime="08:15">08:15</time></dd>
          </div>
          <div>
            <dt>Vende të lira</dt>
            <dd>2</dd>
          </div>
        </dl>
        <Vendtakimi />
      </section>
    </>
  );
}
