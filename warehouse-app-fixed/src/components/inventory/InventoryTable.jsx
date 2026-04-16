import { useState } from 'react';
import { Link } from 'react-router-dom';
import { inventoryApi } from '../../services/inventoryApi';
import ConfirmModal from './ConfirmModal';

export default function InventoryTable({ items, onDeleted }) {
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await inventoryApi.delete(toDelete.id);
      onDeleted(toDelete.id);
    } catch (e) {
      alert('Помилка видалення: ' + e.message);
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  return (
    <>
      <div className="table-card">
        <div className="table-toolbar">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span className="table-title">Список інвентарю</span>
            <span className="table-count">{items.length}</span>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Фото</th>
              <th>Назва</th>
              <th>Опис</th>
              <th>Дії</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id}>
                <td>
                  <ImgCell id={item.id} />
                </td>
                <td><span className="item-name">{item.inventory_name}</span></td>
                <td><span className="item-desc">{item.description || '—'}</span></td>
                <td>
                  <div className="actions">
                    <Link to={`/admin/${item.id}`} className="btn btn-icon btn-view" title="Переглянути">👁️</Link>
                    <Link to={`/admin/${item.id}/edit`} className="btn btn-icon btn-edit" title="Редагувати">✏️</Link>
                    <button className="btn btn-icon btn-del" title="Видалити" onClick={() => setToDelete(item)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {toDelete && (
        <ConfirmModal
          title="Видалити позицію?"
          message={<>Ви впевнені, що хочете видалити <strong>«{toDelete.inventory_name}»</strong>? Цю дію не можна скасувати.</>}
          onConfirm={handleDelete}
          onCancel={() => setToDelete(null)}
          loading={deleting}
        />
      )}
    </>
  );
}

function ImgCell({ id }) {
  const [err, setErr] = useState(false);
  if (err) return <div className="table-img-placeholder">📦</div>;
  return (
    <img
      className="table-img"
      src={inventoryApi.getPhotoUrl(id)}
      alt=""
      onError={() => setErr(true)}
    />
  );
}
