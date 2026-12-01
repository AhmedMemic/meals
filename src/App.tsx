import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TabBar } from './components/TabBar';
import { ToastProvider } from './components/Toast';
import { DealsPage } from './pages/DealsPage';
import { ListPage } from './pages/ListPage';
import { MealEditPage } from './pages/MealEditPage';
import { MealPage } from './pages/MealPage';
import { MealsPage } from './pages/MealsPage';
import { MorePage } from './pages/MorePage';
import { PlanPage } from './pages/PlanPage';
import { removeItem } from './lib/storage';
import { syncWeeklyDeals } from './lib/weeklyDeals';
import { startSync } from './sync/sync';

export function App() {
  // Thursday's sales (GitHub Action) are picked up whenever the app opens.
  useEffect(() => void syncWeeklyDeals(), []);
  // Family sharing (Firestore), if this phone has it on.
  useEffect(() => startSync(), []);
  // The app no longer calls Claude itself: forget a key and city saved by an older version.
  useEffect(() => {
    removeItem('apiKey');
    removeItem('city');
  }, []);

  return (
    <HashRouter>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/lista" replace />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/lista" element={<ListPage />} />
          <Route path="/akcije" element={<DealsPage />} />
          <Route path="/jela" element={<MealsPage />} />
          <Route path="/jela/novo" element={<MealEditPage />} />
          <Route path="/jela/:id" element={<MealPage />} />
          <Route path="/jela/:id/uredi" element={<MealEditPage />} />
          <Route path="/vise" element={<MorePage />} />
          <Route path="*" element={<Navigate to="/lista" replace />} />
        </Routes>
        <TabBar />
      </ToastProvider>
    </HashRouter>
  );
}
