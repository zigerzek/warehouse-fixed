import { useEffect, useState } from 'react';
import { inventoryApi } from '../services/inventoryApi';
import { useFavorites } from '../hooks/useFavorites';
import InventoryCard from '../components/gallery/InventoryCard';
import InventoryQuickView from '../components/gallery/InventoryQuickView';

function SkeletonCards() {
  return (
    <>
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton skeleton-img" />
          <div className="skeleton skeleton-text" />
          <div className="skeleton skeleton-text-sm" />
        </div>
      ))}
    </>
  );
}

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const { isFavorite, toggle } = useFavorites();

  const load = async () => {
    setLoading(true); setError(null);
    try {
      setItems(await inventoryApi.getAll());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="page-body">
      <div className="page-header">
        <div className="page-header-text">
          <h1>🖼️ Галерея інвентарю</h1>
          <p>Перегляд всіх доступних позицій</p>
        </div>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{items.length} позицій</span>
      </div>

      {error && (
        <div className="state-box">
          <div className="state-icon">🔌</div>
          <div className="state-title">Не вдалося завантажити галерею</div>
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

      {!error && (
        <div className="gallery-grid">
          {loading ? (
            <SkeletonCards />
          ) : items.length === 0 ? (
            <div className="state-box" style={{ gridColumn: '1/-1' }}>
              <div className="state-icon">📭</div>
              <div className="state-title">Галерея порожня</div>
              <div className="state-sub">Ще не додано жодної позиції</div>
            </div>
          ) : (
            items.map(item => (
              <InventoryCard
                key={item.id}
                item={item}
                onOpen={setSelected}
                isFavorite={isFavorite(item.id)}
                onToggleFav={toggle}
              />
            ))
          )}
        </div>
      )}

      {selected && (
        <InventoryQuickView
          item={selected}
          onClose={() => setSelected(null)}
          isFavorite={isFavorite(selected.id)}
          onToggleFav={toggle}
        />
      )}
    </div>
  );
}
