import { createContext, useContext, useState, useEffect } from 'react';
import { initialData } from '../data/initialData';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('siteData');
    return saved ? JSON.parse(saved) : initialData;
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('siteData', JSON.stringify(data));
  }, [data]);

  const updateData = (section, newData) => {
    setData(prev => ({
      ...prev,
      [section]: newData
    }));
  };

  const updateSiteInfo = (newInfo) => updateData('siteInfo', { ...data.siteInfo, ...newInfo });
  const updateHero = (newHero) => updateData('hero', { ...data.hero, ...newHero });
  const updateAbout = (newAbout) => updateData('about', { ...data.about, ...newAbout });
  const updateContact = (newContact) => updateData('contact', { ...data.contact, ...newContact });
  const updateTheme = (newTheme) => updateData('theme', { ...data.theme, ...newTheme });

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now()
    };
    setData(prev => ({
      ...prev,
      products: [...prev.products, newProduct]
    }));
  };

  const updateProduct = (id, updatedProduct) => {
    setData(prev => ({
      ...prev,
      products: prev.products.map(p => p.id === id ? { ...p, ...updatedProduct } : p)
    }));
  };

  const deleteProduct = (id) => {
    setData(prev => ({
      ...prev,
      products: prev.products.filter(p => p.id !== id)
    }));
  };

  const addTestimonial = (testimonial) => {
    const newTestimonial = {
      ...testimonial,
      id: Date.now()
    };
    setData(prev => ({
      ...prev,
      testimonials: [...prev.testimonials, newTestimonial]
    }));
  };

  const updateTestimonial = (id, updatedTestimonial) => {
    setData(prev => ({
      ...prev,
      testimonials: prev.testimonials.map(t => t.id === id ? { ...t, ...updatedTestimonial } : t)
    }));
  };

  const deleteTestimonial = (id) => {
    setData(prev => ({
      ...prev,
      testimonials: prev.testimonials.filter(t => t.id !== id)
    }));
  };

  const resetToDefault = () => {
    setData(initialData);
    localStorage.removeItem('siteData');
  };

  const exportData = () => {
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (jsonData) => {
    try {
      const parsed = JSON.parse(jsonData);
      setData(parsed);
      return true;
    } catch (e) {
      console.error('Erro ao importar dados:', e);
      return false;
    }
  };

  return (
    <DataContext.Provider value={{
      data,
      isLoading,
      updateSiteInfo,
      updateHero,
      updateAbout,
      updateContact,
      updateTheme,
      addProduct,
      updateProduct,
      deleteProduct,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      resetToDefault,
      exportData,
      importData
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
