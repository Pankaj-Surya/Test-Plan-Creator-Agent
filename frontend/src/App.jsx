import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layout/DashboardLayout';
import WizardMode from './pages/WizardMode';
import SettingsMode from './pages/SettingsMode';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/wizard" replace />} />
          <Route path="wizard" element={<WizardMode />} />
          <Route path="settings" element={<SettingsMode />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
