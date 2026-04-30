import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import { SidebarProvider } from './context/SidebarContext';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import UserProfile from './pages/UserProfile';
import Billing from './pages/Billing';
import Timeline from './pages/Timeline';
import Tables from './pages/Tables';
import Analytics from './pages/Analytics';
import Maps from './pages/Maps';
import Settings from './pages/Settings';
import Buttons from './pages/Buttons';
import Modals from './pages/Modals';
import Forms from './pages/Forms';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <SidebarProvider>
          <MainLayout>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/tables" element={<Tables />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/maps" element={<Maps />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/components/buttons" element={<Buttons />} />
              <Route path="/components/modals" element={<Modals />} />
              <Route path="/components/forms" element={<Forms />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </MainLayout>
        </SidebarProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
