import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';

function InlineError({ msg }) {
  if (!msg) return null;
  return (
    <div style={{
      background: '#fff5f5', border: '1px solid #fecaca',
      borderRadius: 'var(--radius)', padding: '10px 14px',
      fontSize: 13, color: 'var(--red-600)',
      display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 12,
    }}>
      <span>⚠️</span><span>{msg}</span>
    </div>
  );
}

export default function AdminInventoryEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [nameError, setNameError] = useState('');

  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [photoSaving, setPhotoSaving] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [photoSuccess, setPhotoSuccess] = useState(false);

  useEffect(() => {
    inventoryApi.getById(id)
      .then(d => { setItem(d); setName(d.inventory_name); setDesc(d.description || ''); })
      .catch(e => setSaveError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleTextSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) { setNameError("Назва обов'язкова"); return; }
    setSaving(true);
    setSaveError('');
    try {
      await inventoryApi.update(id, { inventory_name: name.trim(), description: desc.trim() });
      navigate('/admin');
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setPhoto(f);
    setPhotoSuccess(false);
    const reader = new FileReader();
    reader.onload = ev => setPreview(ev.target.result);
    reader.readAsDataURL(f);
  };

  const handlePhotoSave = async (e) => {
    e.preventDefault();
    if (!photo) { setPhotoError('Оберіть фото'); return; }
    setPhotoSaving(true);
    setPhotoError('');
    setPhotoSuccess(false);
    try {
      const fd = new FormData();
      fd.append('photo', photo);
      await inventoryApi.updatePhoto(id, fd);
      setPhotoSuccess(true);
    } catch (err) {
      setPhotoError(err.message);
    } finally {
      setPhotoSaving(false);
    }
  };

  if (loading) return <div className="page-body"><div className="skeleton" style={{ height: 200, borderRadius: 12 }} /></div>;

  return (
    <div className="page-body">
      <div className="breadcrumb">
        <Link to="/admin">Інвентар</Link>
        <span>›</span>
        <Link to={`/admin/${id}`}>{item?.inventory_name || id}</Link>
        <span>›</span>
        <span>Редагування</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 540 }}>
        {/* Text update */}
        <form onSubmit={handleTextSave}>
          <div className="form-card">
            <div className="form-header"><h2>✏️ Текстові дані</h2></div>
            <div className="form-body">
              <InlineError msg={saveError} />
              <div className="form-group">
                <label className="form-label">Назва<span className="required">*</span></label>
                <input className={`form-input${nameError ? ' error' : ''}`} value={name}
                  onChange={e => { setName(e.target.value); setNameError(''); }} />
                {nameError && <span className="form-error">{nameError}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Опис</label>
                <textarea className="form-textarea" value={desc} onChange={e => setDesc(e.target.value)} />
              </div>
            </div>
            <div className="form-footer">
              <button type="button" className="btn btn-ghost" onClick={() => navigate('/admin')}>Скасувати</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? '⏳ Збереження...' : '💾 Зберегти текст'}
              </button>
            </div>
          </div>
        </form>

        {/* Photo update */}
        <form onSubmit={handlePhotoSave}>
          <div className="form-card">
            <div className="form-header"><h2>🖼️ Оновити фотографію</h2></div>
            <div className="form-body">
              <InlineError msg={photoError} />
              {photoSuccess && (
                <div style={{
                  background: '#f0fdf4', border: '1px solid #bbf7d0',
                  borderRadius: 'var(--radius)', padding: '10px 14px',
                  fontSize: 13, color: '#16a34a', display: 'flex', gap: 8, marginBottom: 12,
                }}>✅ Фото успішно оновлено!</div>
              )}
              <div className="file-input-wrapper">
                <input type="file" accept="image/*" onChange={handleFileChange} />
                <div className="file-input-icon">📁</div>
                <p className="file-input-text"><strong>Оберіть нове фото</strong></p>
                {preview && <div className="file-preview"><img src={preview} alt="preview" /></div>}
              </div>
            </div>
            <div className="form-footer">
              <button type="submit" className="btn btn-primary" disabled={photoSaving || !photo}>
                {photoSaving ? '⏳ Завантаження...' : '🖼️ Оновити фото'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
