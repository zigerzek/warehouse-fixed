import { useEffect, useState } from 'react';
import { inventoryApi } from '../../services/inventoryApi';

export default function InventoryQuickView({ item, onClose, isFavorite, onToggleFav }) {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    setLoading(true);
    setDetail(null);
    inventoryApi.getById(item.id)
      .then(setDetail)
      .catch(() => setDetail(item))
      .finally(() => setLoading(false));
  }, [item.id]);

  const data = detail || item;

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      <div className="quickview-overlay" onClick={onClose} />
      <div className="quickview-panel" style={{ position: 'fixed' }}>
        <button className="quickview-close" onClick={onClose}>✕</button>

        {imgErr ? (
          <div className="quickview-img-placeholder">📦</div>
        ) : (
          <img
            className="quickview-img"
            src={inventoryApi.getPhotoUrl(data.id)}
            alt={data.inventory_name}
            onError={() => setImgErr(true)}
          />
        )}

        <div className="quickview-body">
          {loading ? (
            <>
              <div className="skeleton" style={{ height: 22, marginBottom: 8, borderRadius: 6 }} />
              <div className="skeleton" style={{ height: 14, width: '50%', marginBottom: 16, borderRadius: 6 }} />
              <div className="skeleton" style={{ height: 60, borderRadius: 6 }} />
            </>
          ) : (
            <>
              <div className="quickview-name">{data.inventory_name}</div>
              <div className="quickview-id">ID: {data.id}</div>
              <div className="quickview-desc">{data.description || 'Опис відсутній.'}</div>

              <button
                className={`btn${isFavorite ? ' btn-ghost' : ' btn-primary'}`}
                style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}
                onClick={() => onToggleFav(data)}
              >
                {isFavorite ? '💔 Прибрати з улюблених' : '❤️ Додати до улюблених'}
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
