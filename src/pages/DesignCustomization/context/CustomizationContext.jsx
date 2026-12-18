import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { mockDesigns } from '../../../data/mockDesigns';
import CustomizationToast from '../components/CustomizationToast';

const CustomizationContext = createContext();

export const CustomizationProvider = ({ children }) => {
  const { id } = useParams();

  // 1. Load Design
  const design = useMemo(() => {
    return mockDesigns.find(d => d.id === parseInt(id) || String(d.id) === String(id)) || mockDesigns[0];
  }, [id]);

  // 2. Default Configuration
  const defaultConfiguration = useMemo(() => {
    // Check for shared URL configuration
    const params = new URLSearchParams(window.location.search);
    const sharedConfigParam = params.get('config');
    if (sharedConfigParam) {
      try {
        const parsed = JSON.parse(atob(sharedConfigParam));
        return parsed;
      } catch (e) {
        console.warn('Invalid config URL param');
      }
    }

    return {
      frontage: design.frontage || 5,
      depth: design.depth || 20,
      direction: design.direction || 'tay-bac',
      floors: design.floors || 3,
      totalArea: design.area * (design.floors || 3),
      bedrooms: design.bedrooms || 3,
      bathrooms: design.bathrooms || 4,
      style: design.styleId || 'hien-dai',
      budget: '2-3',
      needs: [], // e.g. 'garage', 'elevator'
      primaryColor: '#FFFFFF',
      facadeMaterial: 'default',
      interiorMaterial: 'default',
    };
  }, [design]);

  // 3. State & History (Undo/Redo)
  const [history, setHistory] = useState([defaultConfiguration]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const config = history[currentIndex];

  useEffect(() => {
    // Reset if design changes
    setHistory([defaultConfiguration]);
    setCurrentIndex(0);
  }, [design.id, defaultConfiguration]);

  // 4. Configuration Rules Engine & Update
  const updateConfig = (key, value) => {
    let newConfig = { ...config, [key]: value };

    // Apply rules (example constraints)
    if (key === 'floors') {
      newConfig.totalArea = newConfig.frontage * newConfig.depth * value;
      if (value < 2 && newConfig.bedrooms > 2) {
        newConfig.bedrooms = 2; // Auto-adjust incompatible options
      }
    }
    if (key === 'frontage' || key === 'depth') {
      newConfig.totalArea = newConfig.frontage * newConfig.depth * newConfig.floors;
    }
    
    // Push to history
    const newHistory = history.slice(0, currentIndex + 1);
    newHistory.push(newConfig);
    setHistory(newHistory);
    setCurrentIndex(newHistory.length - 1);
  };

  const toggleNeed = (need) => {
    const needs = [...config.needs];
    if (needs.includes(need)) {
      updateConfig('needs', needs.filter(n => n !== need));
    } else {
      updateConfig('needs', [...needs, need]);
    }
  };

  const undo = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const redo = () => {
    if (currentIndex < history.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const reset = () => {
    setHistory([defaultConfiguration]);
    setCurrentIndex(0);
  };

  // 5. Price Engine
  const priceBreakdown = useMemo(() => {
    let basePrice = 2280000000; // Base construction cost roughly 2.28 tỉ
    let interiorBase = 400000000; // Base interior cost 400tr

    // Floor scaling
    if (config.floors > 3) basePrice += (config.floors - 3) * 500000000;
    if (config.floors < 3) basePrice -= (3 - config.floors) * 300000000;

    // Needs scaling
    if (config.needs.includes('elevator')) basePrice += 300000000;
    if (config.needs.includes('garage')) basePrice += 150000000;
    
    // Materials
    if (config.facadeMaterial === 'premium') basePrice += 200000000;
    if (config.interiorMaterial === 'premium') interiorBase += 150000000;

    return {
      construction: basePrice,
      interior: interiorBase,
      total: basePrice + interiorBase
    };
  }, [config]);

  // --- TOAST NOTIFICATIONS ---
  const [toasts, setToasts] = useState([]);

  const addToast = ({ title, message, type = 'info', duration = 3200 }) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, title, message, type, duration }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // 6. Format currency helper
  const formatPrice = (value) => {
    if (value >= 1000000000) {
      return (value / 1000000000).toFixed(2).replace(/\.00$/, '') + ' tỷ';
    }
    return (value / 1000000).toFixed(0) + ' triệu';
  };

  // 7. Save / Persist
  const saveConfiguration = () => {
    const savedConfig = {
      designId: design.id,
      configuration: config,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(`customizeDraft:${design.id}`, JSON.stringify(savedConfig));
    addToast({
      title: 'Đã lưu cấu hình',
      message: 'Cấu hình thiết kế đã được lưu thành công vào dự án của bạn!',
      type: 'success',
      duration: 3500
    });
  };

  const value = {
    design,
    config,
    updateConfig,
    toggleNeed,
    undo,
    redo,
    reset,
    canUndo: currentIndex > 0,
    canRedo: currentIndex < history.length - 1,
    priceBreakdown,
    formatPrice,
    saveConfiguration,
    addToast
  };

  return (
    <CustomizationContext.Provider value={value}>
      {children}
      <CustomizationToast toasts={toasts} removeToast={removeToast} />
    </CustomizationContext.Provider>
  );
};

export const useCustomization = () => useContext(CustomizationContext);
