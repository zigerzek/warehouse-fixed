import { useState } from 'react';

export default function InventoryForm({ initial = {}, onSubmit, loading, mode = 'create' }) {
  const [name, setName] = useState(initial.inventory_name || '');
  const [desc, setDesc] = useState(initial.description || '');
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Назва є обов\'язковою';
    if (mode === 'create' && !photo) e.photo = 'Фото є обов\'язковим';
    return e;
  };

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setPhoto(f);
    const reader = new FileReader();
    reader.onload = ev => setPreview(ev.target.result);
    reader.readAsDataURL(f);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({ name: name.trim(), description: desc.trim(), photo });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-card">
        <div className="form-header">
          <h2>{mode === 'create' ? '➕ Нова позиція інвентарю' : '✏️ Редагування інвентарю'}</h2>
        </div>

        <div className="form-body">
          {/* Text fields */}
          <div className="form-section">
            <div className="form-section-title">Основна інформація</div>
            <div className="form-section-body">
              <div className="form-group">
                <label className="form-label">Назва<span className="required">*</span></label>
                <input
                  className={`form-input${errors.name ? ' error' : ''}`}
                  value={name}
                  onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: '' })); }}
                  placeholder="Введіть назву інвентарю"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Опис</label>
                <textarea
                  className="form-textarea"
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  placeholder="Опишіть інвентар..."
                />
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="form-section">
            <div className="form-section-title">
              Фотографія{mode === 'create' && <span className="required">*</span>}
            </div>
            <div className="form-section-body">
              <div className={`file-input-wrapper${errors.photo ? ' error' : ''}`}>
                <input type="file" accept="image/*" onChange={handleFile} />
                <div className="file-input-icon">🖼️</div>
                <p className="file-input-text">
                  <strong>Натисніть або перетягніть</strong> файл сюди
                </p>
                <p className="form-hint">PNG, JPG, WEBP до 10MB</p>
                {preview && (
                  <div className="file-preview">
                    <img src={preview} alt="preview" />
                  </div>
                )}
              </div>
              {errors.photo && <span className="form-error">{errors.photo}</span>}
              {mode === 'edit' && !photo && (
                <p className="form-hint">Залиште порожнім, щоб не змінювати фото</p>
              )}
            </div>
          </div>
        </div>

        <div className="form-footer">
          <button type="button" className="btn btn-ghost" onClick={() => window.history.back()}>
            Скасувати
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '⏳ Збереження...' : mode === 'create' ? '✅ Створити' : '💾 Зберегти'}
          </button>
        </div>
      </div>
    </form>
  );
}
