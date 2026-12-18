import React, { createContext, useContext, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PREDICTION_DATA } from '../data/predictionData';

const PredictionContext = createContext();

export const PredictionProvider = ({ children }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Initialize state from URL params or defaults
  const [locationId, setLocationId] = useState(searchParams.get('location') || 'hcm');
  const [propertyType, setPropertyType] = useState(searchParams.get('type') || 'all');
  const [timeRange, setTimeRange] = useState(searchParams.get('period') || '5y');
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'Tổng quan');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [currentData, setCurrentData] = useState(PREDICTION_DATA['hcm']);
  
  // Sync URL params when state changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (locationId !== 'hcm') params.set('location', locationId);
    if (propertyType !== 'all') params.set('type', propertyType);
    if (timeRange !== '5y') params.set('period', timeRange);
    if (activeTab !== 'Tổng quan') params.set('tab', activeTab);
    
    setSearchParams(params, { replace: true });
  }, [locationId, propertyType, timeRange, activeTab, setSearchParams]);

  // Update current data when location changes
  useEffect(() => {
    if (PREDICTION_DATA[locationId]) {
      setCurrentData(PREDICTION_DATA[locationId]);
    } else {
      // Fallback to hcm if invalid
      setCurrentData(PREDICTION_DATA['hcm']);
    }
  }, [locationId]);

  const updateLocation = (newLocationId) => {
    if (PREDICTION_DATA[newLocationId]) {
      setLocationId(newLocationId);
    }
  };

  const value = {
    locationId,
    updateLocation,
    propertyType,
    setPropertyType,
    timeRange,
    setTimeRange,
    activeTab,
    setActiveTab,
    searchTerm,
    setSearchTerm,
    currentData
  };

  return (
    <PredictionContext.Provider value={value}>
      {children}
    </PredictionContext.Provider>
  );
};

export const usePrediction = () => {
  const context = useContext(PredictionContext);
  if (!context) {
    throw new Error('usePrediction must be used within a PredictionProvider');
  }
  return context;
};
