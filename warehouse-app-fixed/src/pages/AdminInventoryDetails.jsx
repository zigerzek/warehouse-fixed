import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import InventoryDetails from '../components/inventory/InventoryDetails';

export default function AdminInventoryDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    inventoryApi.getById(id)
      .then(setItem)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="page-body">
      <div className="breadcrumb">
        <Link to="/admin">Інвентар</Link>
        <span>›</span>
        <span>{item?.inventory_name || id}</span>
      </div>

      {loading && <div className="skeleton" style={{ height: 360, borderRadius: 12, maxWidth: 640 }} />}
      {error && (
        <div className="state-box">
          <div className="state-icon">⚠️</div>
          <div className="state-title">Помилка</div>
          <div className="state-sub">{error}</div>
        </div>
      )}
      {item && (
        <>
          <InventoryDetails item={item} />
          <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
            <Link to={`/admin/${id}/edit`} className="btn btn-primary">✏️ Редагувати</Link>
            <Link to="/admin" className="btn btn-ghost">← Назад</Link>
          </div>
        </>
      )}
    </div>
  );
}
