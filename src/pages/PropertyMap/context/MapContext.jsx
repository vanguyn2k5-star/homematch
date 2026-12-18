import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { properties as mockHouses } from '../../../data/mockProperties';
import { mockLands } from '../../../data/mockLands';
import { useAppContext } from '../../../context/AppContext';

const MapContext = createContext();

export const useMapContext = () => useContext(MapContext);

// Normalize data to MapProperty interface
const normalizeData = () => {
  const houses = mockHouses.map(h => ({
    id: `house-${h.id}`,
    originalId: h.id,
    type: 'house',
    title: h.title,
    price: h.priceVal,
    priceFormatted: h.price,
    area: h.area,
    bedrooms: h.beds,
    bathrooms: h.baths,
    location: {
      latitude: h.latitude,
      longitude: h.longitude,
      address: h.location,
    },
    thumbnail: h.img,
    featured: h.isHot,
    virtualTour: h.virtualTour || { enabled: false },
    legalStatus: h.legalStatus,
    propertyUrl: `/chi-tiet-nha/${h.id}`,
    category: h.category
  }));

  const lands = mockLands.map(l => ({
    id: `land-${l.id}`,
    originalId: l.id,
    type: 'land',
    title: l.title,
    price: l.priceVal,
    priceFormatted: l.price,
    area: l.area,
    location: {
      latitude: l.address?.latitude || l.latitude,
      longitude: l.address?.longitude || l.longitude,
      address: l.location,
      province: l.address?.province,
      district: l.address?.district,
      ward: l.address?.ward,
    },
    thumbnail: l.img,
    featured: l.isHot,
    virtualTour: l.virtualTour || { enabled: false },
    legalStatus: l.legalStatus,
    propertyUrl: `/chi-tiet-dat/${l.id}`,
    category: l.category
  }));

  return [...houses, ...lands].filter(p => p.location.latitude && p.location.longitude);
};

export const MapProvider = ({ children }) => {
  const [allProperties, setAllProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);
  const [hoveredPropertyId, setHoveredPropertyId] = useState(null);
  
  // Map State
  const [mapState, setMapState] = useState({
    center: [10.8, 106.7], // Default HCMC
    zoom: 12,
    mapType: 'standard', // standard | satellite
    bounds: null
  });

  // Filter State
  const [filters, setFilters] = useState({
    type: 'all', // all, house, land
    query: '',
    minPrice: null,
    maxPrice: null,
    minArea: null,
    maxArea: null,
  });

  // Drawing State
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [drawnPolygon, setDrawnPolygon] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  // Load properties and parse URL params on mount
  useEffect(() => {
    const data = normalizeData();
    setAllProperties(data);
    
    const params = new URLSearchParams(location.search);
    const type = params.get('type') || 'all';
    const query = params.get('query') || '';
    const propId = params.get('property');
    
    setFilters(prev => ({ ...prev, type, query }));
    if (propId) {
      setSelectedPropertyId(propId);
      // find prop and set center
      const prop = data.find(p => p.id === propId || p.originalId.toString() === propId);
      if (prop) {
        setSelectedPropertyId(prop.id);
        setMapState(prev => ({ ...prev, center: [prop.location.latitude, prop.location.longitude], zoom: 15 }));
      }
    }
  }, []); // Run once on mount

  // Update filtered properties when filters or bounds change
  useEffect(() => {
    let result = allProperties;

    // Type filter
    if (filters.type !== 'all') {
      result = result.filter(p => p.type === filters.type);
    }
    
    // Query filter
    if (filters.query) {
      const q = filters.query.toLowerCase().replace(/^(p\.|q\.|phường|quận)\s+/g, '').trim();
      let queryResult = result.filter(p => {
        const title = p.title.toLowerCase();
        const address = p.location.address.toLowerCase();
        return title.includes(q) || address.includes(q);
      });
      
      // Prototype fallback: if properties match, we still want to show all other properties 
      // on the map so it looks lively and full of data. We just put the matching ones first.
      const others = result.filter(p => !queryResult.includes(p));
      result = [...queryResult, ...others];
    }

    // Price filter
    if (filters.minPrice) {
      result = result.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice) {
      result = result.filter(p => p.price <= filters.maxPrice);
    }

    // Area filter
    if (filters.minArea) {
      result = result.filter(p => p.area >= filters.minArea);
    }
    if (filters.maxArea) {
      result = result.filter(p => p.area <= filters.maxArea);
    }

    // Bounds filter (client-side spatial query)
    /*
    if (mapState.bounds) {
      result = result.filter(p => {
        const { latitude, longitude } = p.location;
        const { north, south, east, west } = mapState.bounds;
        return latitude <= north && latitude >= south && longitude <= east && longitude >= west;
      });
    }
    */

    setFilteredProperties(result);
  }, [allProperties, filters]); // removed mapState.bounds dependency so list doesn't vanish if dragging map unless explicitly filtering by bounds.

  // Mock Map Centering for Popular Queries
  useEffect(() => {
    if (filters.query) {
      const q = filters.query.toLowerCase();
      const mockLocations = {
        'an phú': [10.8016, 106.7455],
        'thảo điền': [10.8058, 106.7388],
        'hiệp bình chánh': [10.8267, 106.7171],
        'phú hữu': [10.8019, 106.7925],
        'linh chiểu': [10.8529, 106.7584],
        'vinhomes': [10.8351, 106.8329],
        'masteri': [10.8039, 106.7423]
      };
      
      for (const [key, coords] of Object.entries(mockLocations)) {
        if (q.includes(key)) {
          setMapState(prev => ({ ...prev, center: coords, zoom: 15 }));
          break;
        }
      }
    }
  }, [filters.query]);

  // Update URL state when filters/selection changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.type !== 'all') params.set('type', filters.type);
    if (filters.query) params.set('query', filters.query);
    if (selectedPropertyId) params.set('property', selectedPropertyId);
    
    navigate({ search: params.toString() }, { replace: true });
  }, [filters.type, filters.query, selectedPropertyId, navigate]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const selectedProperty = useMemo(() => {
    return allProperties.find(p => p.id === selectedPropertyId);
  }, [allProperties, selectedPropertyId]);

  return (
    <MapContext.Provider value={{
      allProperties,
      filteredProperties,
      selectedPropertyId,
      setSelectedPropertyId,
      hoveredPropertyId,
      setHoveredPropertyId,
      selectedProperty,
      mapState,
      setMapState,
      filters,
      updateFilter,
      setFilters,
      isDrawingMode,
      setIsDrawingMode,
      drawnPolygon,
      setDrawnPolygon
    }}>
      {children}
    </MapContext.Provider>
  );
};
