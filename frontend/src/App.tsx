import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Users from './components/Users';
import Orders from './components/Orders';
import Products from './components/Products';
import Analytics from './components/Analytics';
import Settings from './components/Settings';
import Help from './components/Help';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="ry-app">
        {/* Morphing blob decorations */}
        <div className="ry-blob ry-blob-1" />
        <div className="ry-blob ry-blob-2" />
        <div className="ry-blob ry-blob-3" />

        <Header />
        <div className="ry-body">
          <Sidebar />
          <main className="ry-content">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/users" element={<Users />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/products" element={<Products />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<Help />} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
