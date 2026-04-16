import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import InventoryCard from '../components/gallery/InventoryCard';
import InventoryQuickView from '../components/gallery/InventoryQuickView';

export default function Favorites() {
  const { favorites, toggle, isFavorite, remove } = useFavorites();
  const [selected, setSelected] = useState(null);

  return (
    <div className="page-body">
      <div className="page-header">
        <div className="page-header-text">
          <h1>❤️ Улюблені</h1>
          <p>Збережені позиції інвентарю</p>
        </div>
        {favorites.length > 0 && (
          <span className="badge-fav">❤️ {favorites.length} позицій</span>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="fav-empty">
          <div style={{ fontSize: 52 }}>🤍</div>
          <div className="state-title">Улюблених ще немає</div>
          <div className="state-sub">Натискайте ❤️ на картках у галереї, щоб зберігати позиції</div>
          <Link to="/gallery" className="btn btn-primary" style={{ marginTop: 12 }}>
            🖼️ Перейти до галереї
          </Link>
        </div>
      ) : (
        <div className="gallery-grid">
          {favorites.map(item => (
            <InventoryCard
              key={item.id}
              item={item}
              onOpen={setSelected}
              isFavorite={isFavorite(item.id)}
              onToggleFav={toggle}
            />
          ))}
        </div>
      )}

      {selected && (
        <InventoryQuickView
          item={selected}
          onClose={() => setSelected(null)}
          isFavorite={isFavorite(selected.id)}
          onToggleFav={(item) => {
            toggle(item);
            if (isFavorite(item.id)) setSelected(null);
          }}
        />
      )}
    </div>
  );
}
