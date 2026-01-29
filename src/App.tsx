import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Under30CategoryPage } from './pages/Under30CategoryPage/Under30CategoryPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/30-under-30/2025/ai" replace />} />
        <Route path="/30-under-30/2025/ai" element={<Under30CategoryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
