const express = require('express');
const cors    = require('cors');
const multer  = require('multer');
const path    = require('path');
const fs      = require('fs');
const { v4: uuidv4 } = require('uuid');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Директорії ──────────────────────────────────────────────────────────────
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const DB_FILE     = path.join(__dirname, 'db.json');

if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// ─── Проста JSON-база даних ───────────────────────────────────────────────────
function readDB() {
  if (!fs.existsSync(DB_FILE)) return { inventory: [] };
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8')); }
  catch { return { inventory: [] }; }
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// ─── Multer (збереження фото) ─────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename:    (req, file, cb) => {
    // req.body is NOT available during multer's filename callback for multipart requests,
    // so we store the generated id on req._newId directly instead.
    const id  = req.params.id || req._newId || uuidv4();
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    cb(null, `${id}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Дозволені лише зображення'));
  },
});

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Хелпер: знайти фото запису (може бути .jpg .png .webp тощо)
function findPhoto(id) {
  const files = fs.readdirSync(UPLOADS_DIR);
  const found = files.find(f => path.parse(f).name === id);
  return found ? path.join(UPLOADS_DIR, found) : null;
}

// ─── ROUTES ───────────────────────────────────────────────────────────────────

// GET /inventory — список усіх позицій
app.get('/inventory', (req, res) => {
  const db = readDB();
  res.json(db.inventory);
});

// GET /inventory/:id — деталі однієї позиції
app.get('/inventory/:id', (req, res) => {
  const db   = readDB();
  const item = db.inventory.find(i => i.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Не знайдено' });
  res.json(item);
});

// GET /inventory/:id/photo — фото позиції
app.get('/inventory/:id/photo', (req, res) => {
  const photo = findPhoto(req.params.id);
  if (!photo) return res.status(404).json({ error: 'Фото не знайдено' });
  res.sendFile(photo);
});

// POST /register — створити нову позицію (multipart/form-data)
app.post('/register', (req, res, next) => {
  // Генеруємо id заздалегідь і зберігаємо на req (не req.body — воно ще не заповнене multer-ом)
  const newId = uuidv4();
  req._newId = newId;

  upload.single('photo')(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });

    const { inventory_name, description } = req.body;
    if (!inventory_name || !inventory_name.trim()) {
      // Видаляємо завантажений файл якщо валідація не пройшла
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: 'inventory_name є обов\'язковим' });
    }

    const db   = readDB();
    const item = {
      id:             newId,
      inventory_name: inventory_name.trim(),
      description:    (description || '').trim(),
      created_at:     new Date().toISOString(),
    };

    // Перейменовуємо файл щоб ім'я точно відповідало id
    if (req.file) {
      const ext     = path.extname(req.file.originalname).toLowerCase() || '.jpg';
      const newPath = path.join(UPLOADS_DIR, `${newId}${ext}`);
      if (req.file.path !== newPath) {
        fs.renameSync(req.file.path, newPath);
      }
    }

    db.inventory.push(item);
    writeDB(db);
    res.status(201).json(item);
  });
});

// PUT /inventory/:id — оновити текстові поля (JSON)
app.put('/inventory/:id', (req, res) => {
  const db  = readDB();
  const idx = db.inventory.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Не знайдено' });

  const { inventory_name, description } = req.body;
  if (inventory_name !== undefined) db.inventory[idx].inventory_name = inventory_name.trim();
  if (description  !== undefined) db.inventory[idx].description  = description.trim();
  db.inventory[idx].updated_at = new Date().toISOString();

  writeDB(db);
  res.json(db.inventory[idx]);
});

// PUT /inventory/:id/photo — оновити фото (multipart/form-data)
app.put('/inventory/:id/photo', (req, res, next) => {
  upload.single('photo')(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: 'Файл не передано' });

    const db  = readDB();
    const idx = db.inventory.findIndex(i => i.id === req.params.id);
    if (idx === -1) {
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ error: 'Не знайдено' });
    }

    // Видаляємо старе фото
    const oldPhoto = findPhoto(req.params.id);
    if (oldPhoto && oldPhoto !== req.file.path) {
      try { fs.unlinkSync(oldPhoto); } catch {}
    }

    // Перейменовуємо нове фото за id
    const ext     = path.extname(req.file.originalname).toLowerCase() || '.jpg';
    const newPath = path.join(UPLOADS_DIR, `${req.params.id}${ext}`);
    if (req.file.path !== newPath) fs.renameSync(req.file.path, newPath);

    db.inventory[idx].updated_at = new Date().toISOString();
    writeDB(db);
    res.json({ ok: true, message: 'Фото оновлено' });
  });
});

// DELETE /inventory/:id — видалити позицію
app.delete('/inventory/:id', (req, res) => {
  const db  = readDB();
  const idx = db.inventory.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Не знайдено' });

  // Видаляємо фото
  const photo = findPhoto(req.params.id);
  if (photo) { try { fs.unlinkSync(photo); } catch {} }

  db.inventory.splice(idx, 1);
  writeDB(db);
  res.json({ ok: true, message: 'Видалено' });
});

// ─── Запуск ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Warehouse API запущено: http://localhost:${PORT}`);
  console.log(`   GET    /inventory`);
  console.log(`   GET    /inventory/:id`);
  console.log(`   GET    /inventory/:id/photo`);
  console.log(`   POST   /register`);
  console.log(`   PUT    /inventory/:id`);
  console.log(`   PUT    /inventory/:id/photo`);
  console.log(`   DELETE /inventory/:id`);
});
