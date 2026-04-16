import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import InventoryTable from '../components/inventory/InventoryTable';

export default function AdminInventory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await inventoryApi.getAll();
      setItems(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDeleted = (id) => setItems(prev => prev.filter(i => i.id !== id));

  return (
    <div className="page-body">
      <div className="page-header">
        <div className="page-header-text">
          <h1>Інвентар складу</h1>
          <p>Управління всіма позиціями інвентарю</p>
        </div>
        <Link to="/admin/create" className="btn btn-primary">➕ Додати позицію</Link>
      </div>

      {loading && (
        <div style={{ display: 'grid', gap: 10 }}>
          {[1,2,3,4].map(n => (
            <div key={n} className="skeleton" style={{ height: 58, borderRadius: 8 }} />
          ))}
        </div>
      )}

      {error && (
        <div className="state-box">
          <div className="state-icon">🔌</div>
          <div className="state-title">Не вдалося завантажити інвентар</div>
          <div className="state-sub">{error}</div>
          <div style={{
            marginTop: 8,
            padding: '10px 16px',
            background: 'var(--sky-50)',
            border: '1px solid var(--sky-200)',
            borderRadius: 'var(--radius)',
            fontSize: 12.5,
            color: 'var(--sky-700)',
            maxWidth: 360,
            lineHeight: 1.6,
          }}>
            💡 Переконайтесь що бекенд-сервер запущений і адреса у <code>.env</code> правильна
          </div>
          <button className="btn btn-primary" onClick={load} style={{ marginTop: 12 }}>🔄 Спробувати знову</button>
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="state-box">
          <div className="state-icon">📭</div>
          <div className="state-title">Інвентар порожній</div>
          <div className="state-sub">Додайте першу позицію, щоб почати</div>
          <Link to="/admin/create" className="btn btn-primary" style={{ marginTop: 8 }}>➕ Додати позицію</Link>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <InventoryTable items={items} onDeleted={handleDeleted} />
      )}
    </div>
  );
}
