import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import LandingPage from './pages/LandingPage';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import SiteInfoAdmin from './admin/SiteInfoAdmin';
import HeroAdmin from './admin/HeroAdmin';
import AboutAdmin from './admin/AboutAdmin';
import ProductsAdmin from './admin/ProductsAdmin';
import TestimonialsAdmin from './admin/TestimonialsAdmin';
import ThemeAdmin from './admin/ThemeAdmin';
import SettingsAdmin from './admin/SettingsAdmin';
import ThemeProvider from './components/ThemeProvider';

function App() {
  return (
    <DataProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<LandingPage />} />

            {/* Admin Panel */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="site-info" element={<SiteInfoAdmin />} />
              <Route path="hero" element={<HeroAdmin />} />
              <Route path="about" element={<AboutAdmin />} />
              <Route path="products" element={<ProductsAdmin />} />
              <Route path="testimonials" element={<TestimonialsAdmin />} />
              <Route path="theme" element={<ThemeAdmin />} />
              <Route path="settings" element={<SettingsAdmin />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </DataProvider>
  );
}

export default App;
