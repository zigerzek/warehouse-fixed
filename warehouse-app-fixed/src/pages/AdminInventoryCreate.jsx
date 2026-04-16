import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import InventoryForm from '../components/inventory/InventoryForm';
import { inventoryApi } from '../services/inventoryApi';

export default function AdminInventoryCreate() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async ({ name, description, photo }) => {
    setLoading(true);
    setApiError('');
    try {
      const fd = new FormData();
      fd.append('inventory_name', name);
      fd.append('description', description);
      if (photo) fd.append('photo', photo);
      await inventoryApi.create(fd);
      navigate('/admin');
    } catch (e) {
      setApiError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-body">
      <div className="breadcrumb">
        <Link to="/admin">Інвентар</Link>
        <span>›</span>
        <span>Нова позиція</span>
      </div>

      {apiError && (
        <div style={{
          background: '#fff5f5',
          border: '1px solid #fecaca',
          borderRadius: 'var(--radius)',
          padding: '12px 16px',
          marginBottom: 16,
          fontSize: 13,
          color: 'var(--red-600)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 8,
          maxWidth: 540,
        }}>
          <span>⚠️</span>
          <span>{apiError}</span>
        </div>
      )}

      <InventoryForm onSubmit={handleSubmit} loading={loading} mode="create" />
    </div>
  );
}
