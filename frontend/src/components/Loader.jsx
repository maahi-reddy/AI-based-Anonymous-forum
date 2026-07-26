export default function Loader({ label = "Loading" }) {
  return (
    <div className="loader-row">
      <span className="spinner" /> {label}…
    </div>
  );
}
