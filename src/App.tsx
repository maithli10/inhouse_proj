import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { DeviceMonitor } from './pages/DeviceMonitor';
import { AlertsPage } from './pages/Alerts';
import { TrafficAnalytics } from './pages/TrafficAnalytics';
import  LandingPage from './pages/LandingPage';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>

          {/* Landing */}
          <Route path="/" element={<LandingPage />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={
            <Layout>
              <Dashboard />
            </Layout>
          } />

          <Route path="/devices" element={
            <Layout>
              <DeviceMonitor />
            </Layout>
          } />

          <Route path="/alerts" element={
            <Layout>
              <AlertsPage />
            </Layout>
          } />

          <Route path="/analytics" element={
            <Layout>
              <TrafficAnalytics />
            </Layout>
          } />

        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
