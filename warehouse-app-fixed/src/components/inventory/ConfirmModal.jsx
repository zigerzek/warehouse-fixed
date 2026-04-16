export default function ConfirmModal({ title, message, onConfirm, onCancel, loading }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-icon">🗑️</span>
          <span className="modal-title">{title || 'Підтвердження'}</span>
        </div>
        <div className="modal-body">{message}</div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onCancel} disabled={loading}>Скасувати</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? '...' : 'Видалити'}
          </button>
        </div>
      </div>
    </div>
  );
}
