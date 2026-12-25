export default function GabimDatabaze() {
  return (
    <>
      <h1>Nuk u lidhëm me databazën</h1>
      <div className="panel message-panel">
        <p>Udhëtimet nuk mund të ngarkohen tani.</p>
        <form method="get">
          <button className="action action-primary" type="submit">Provo përsëri</button>
        </form>
      </div>
    </>
  );
}
