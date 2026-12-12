export default function Loader({ visible }) {
  return (
    <div className={`loader ${visible ? "loader--visible" : ""}`} aria-hidden={!visible}>
      <div className="loader__mark"><span>J</span><span>D</span><span>R</span></div>
      <p>Assembling the workbench…</p>
    </div>
  );
}

