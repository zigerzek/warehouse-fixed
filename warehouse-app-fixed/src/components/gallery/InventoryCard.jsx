import { useState } from 'react';
import { inventoryApi } from '../../services/inventoryApi';

export default function InventoryCard({ item, onOpen, isFavorite, onToggleFav }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="gallery-card" onClick={() => onOpen(item)}>
      <div className="gallery-card-img-wrap">
        {imgErr ? (
          <div className="gallery-card-placeholder">📦</div>
        ) : (
          <img
            src={inventoryApi.getPhotoUrl(item.id)}
            alt={item.inventory_name}
            onError={() => setImgErr(true)}
            loading="lazy"
          />
        )}
        <button
          className={`fav-btn${isFavorite ? ' active' : ''}`}
          onClick={e => { e.stopPropagation(); onToggleFav(item); }}
          title={isFavorite ? 'Прибрати з улюблених' : 'Додати до улюблених'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="gallery-card-body">
        <div className="gallery-card-name">{item.inventory_name}</div>
      </div>
    </div>
  );
}
