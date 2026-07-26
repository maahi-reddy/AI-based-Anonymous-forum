import { MaskSvg } from "../utils/mask";

export default function EmptyState({ title, subtitle, action }) {
  return (
    <div className="empty-state">
      <MaskSvg seed="empty-state" size={48} />
      <h3>{title}</h3>
      <p>{subtitle}</p>
      {action && (
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
