import { useState } from 'react';
import { inventoryApi } from '../../services/inventoryApi';

export default function InventoryDetails({ item }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="detail-card">
      {imgErr ? (
        <div className="detail-image-placeholder">📦</div>
      ) : (
        <img
          className="detail-image"
          src={inventoryApi.getPhotoUrl(item.id)}
          alt={item.inventory_name}
          onError={() => setImgErr(true)}
        />
      )}
      <div className="detail-body">
        <div className="detail-name">{item.inventory_name}</div>
        <div className="detail-id">ID: {item.id}</div>
        <div className="detail-desc">{item.description || 'Опис відсутній.'}</div>
      </div>
    </div>
  );
}
