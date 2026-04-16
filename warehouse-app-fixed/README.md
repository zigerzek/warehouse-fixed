# WarehouseMS — Складська система

React-застосунок для моделювання роботи складу.
**Лабораторні роботи 7–8** | React 18 + Vite + react-router-dom v6

## 🚀 Запуск

### 1. Встановити залежності
```bash
npm install
```

### 2. Налаштувати API URL
```bash
cp .env.example .env
# відредагуйте .env: VITE_API_URL=http://localhost:3000
```

### 3. Запустити
```bash
npm run dev
```
Відкрийте: http://localhost:5173

## 🔌 API ендпоінти
| Метод | URL | Опис |
|-------|-----|------|
| GET | /inventory | Список |
| GET | /inventory/:id | Деталі |
| POST | /register | Створити (multipart) |
| PUT | /inventory/:id | Оновити текст (JSON) |
| PUT | /inventory/:id/photo | Оновити фото (multipart) |
| DELETE | /inventory/:id | Видалити |
| GET | /inventory/:id/photo | Фото |
