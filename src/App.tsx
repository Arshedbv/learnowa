import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { AuthPage } from './pages/AuthPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CoursePage } from './pages/CoursePage';
import { DashboardPage } from './pages/DashboardPage';
import { ExplorePage } from './pages/ExplorePage';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/course/:id" element={<CoursePage />} />
      </Route>
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/checkout/:id" element={<CheckoutPage />} />
      <Route path="/learn/:id" element={<LearnPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
