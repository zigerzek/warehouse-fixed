import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';
import Gallery from './pages/Gallery';
import Favorites from './pages/Favorites';

function Layout({ title, children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="topbar">
          <span className="topbar-title">{title}</span>
          <span className="topbar-sub">WarehouseMS · Складська система</span>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin" replace />} />

        <Route path="/admin" element={
          <Layout title="Адмін-панель інвентарю">
            <AdminInventory />
          </Layout>
        } />
        <Route path="/admin/create" element={
          <Layout title="Нова позиція">
            <AdminInventoryCreate />
          </Layout>
        } />
        <Route path="/admin/:id" element={
          <Layout title="Деталі позиції">
            <AdminInventoryDetails />
          </Layout>
        } />
        <Route path="/admin/:id/edit" element={
          <Layout title="Редагування позиції">
            <AdminInventoryEdit />
          </Layout>
        } />

        <Route path="/gallery" element={
          <Layout title="Галерея інвентарю">
            <Gallery />
          </Layout>
        } />
        <Route path="/favorites" element={
          <Layout title="Улюблені">
            <Favorites />
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}
