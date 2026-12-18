import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { mockArchitects } from '../data/mockArchitects';
import { architectService } from '../services/architectService';

const defaultArchitectsState = {
  architects: mockArchitects,
  filteredArchitects: mockArchitects,
  filters: {},
  updateFilter: () => {},
  toggleSpecialty: () => {},
  clearFilters: () => {},
  sort: 'recommend',
  setSort: () => {},
  favorites: [],
  toggleFavorite: () => {}
};

const ArchitectsContext = createContext(defaultArchitectsState);

export const useArchitects = () => useContext(ArchitectsContext) || defaultArchitectsState;

export const ArchitectsProvider = ({ children }) => {
  const [architects, setArchitects] = useState(mockArchitects);

  useEffect(() => {
    const fetchArchitects = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/v1/architects');
        if (res.ok) {
          const data = await res.json();
          if (data.data && data.data.length > 0) {
            const formatted = data.data.map((arc) => ({
              id: `arc_00${arc.ArchitectId}`,
              backendId: arc.ArchitectId,
              slug: `kts-${arc.ArchitectId}`,
              name: arc.Name,
              title: arc.Title || 'Kiến trúc sư',
              verified: arc.Verified !== undefined ? !!arc.Verified : true,
              rating: arc.Rating ? Number(arc.Rating) : 5.0,
              reviews: arc.Reviews || arc.ReviewCount || 0,
              reviewCount: arc.Reviews || arc.ReviewCount || 0,
              projects: arc.Projects || arc.ProjectsCount || 0,
              projectsCount: arc.Projects || arc.ProjectsCount || 0,
              experience: arc.Experience || `${arc.ExperienceYears || 5} năm`,
              experienceYears: arc.ExperienceYears || 5,
              avatar: arc.Avatar || '/avatars/arch1.png',
              coverImage: arc.CoverImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
              location: {
                city: arc.City || (arc.Location || 'TP. Hồ Chí Minh'),
                district: arc.District || ''
              },
              company: arc.Company || '',
              about: arc.Bio || arc.About || 'Kiến trúc sư chuyên nghiệp tại HomeMatch.',
              bio: arc.Bio || arc.About || 'Kiến trúc sư chuyên nghiệp tại HomeMatch.',
              specialties: Array.isArray(arc.Specialties) ? arc.Specialties : (arc.Specialties ? [arc.Specialties] : []),
              styles: Array.isArray(arc.Styles) ? arc.Styles : (arc.Styles ? [arc.Styles] : []),
              services: Array.isArray(arc.Services) ? arc.Services : [],
              consultationPrice: arc.ConsultationPrice || 500000,
              startingPrice: arc.StartingPrice || 100000000,
              languages: Array.isArray(arc.Languages) ? arc.Languages : ['Tiếng Việt'],
              availability: arc.Availability || 'Available',
              socialLinks: typeof arc.SocialLinks === 'object' && arc.SocialLinks ? arc.SocialLinks : {},
              contact: { phone: arc.Phone || '', email: arc.Email || '' }
            }));
            setArchitects(formatted);
          }
        }
      } catch (e) {
        console.error('Failed to fetch architects:', e);
      }
    };
    fetchArchitects();
  }, []);

  // Trạng thái bộ lọc
  const [filters, setFilters] = useState({
    search: '',
    specialties: [], // mảng các chuỗi Dịch vụ & Loại công trình
    location: '', // HCM, HN, DN...
    style: '', // modern, minimalist...
    experience: 0, // số năm tối thiểu
    minRating: 0, // số sao tối thiểu
    priceRange: [0, 2000000000], // 0 đến 2 tỷ+
  });

  const [sort, setSort] = useState('recommend'); 
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('hm_token');
    if (!token) return;
    architectService.getFollowedArchitects()
      .then(({ data = [] }) => setFavorites(data.map(architect => `arc_00${architect.ArchitectId}`)))
      .catch(() => setFavorites([]));
  }, []);

  const toggleFavorite = async (id) => {
    const architect = architects.find(item => item.id === id);
    const backendId = architect?.backendId;
    if (!backendId) return false;
    const isFollowing = favorites.includes(id);
    if (isFollowing) {
      await architectService.unfollowArchitect(backendId);
    } else {
      await architectService.followArchitect(backendId);
    }
    setFavorites(prev => isFollowing ? prev.filter(favoriteId => favoriteId !== id) : [...prev, id]);
    return true;
  };

  // Cập nhật bộ lọc
  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleSpecialty = (specialty) => {
    setFilters(prev => {
      const current = prev.specialties;
      if (current.includes(specialty)) {
        return { ...prev, specialties: current.filter(s => s !== specialty) };
      }
      return { ...prev, specialties: [...current, specialty] };
    });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      specialties: [],
      location: '',
      style: '',
      experience: 0,
      minRating: 0,
      priceRange: [0, 2000000000],
    });
  };

  // Lọc danh sách
  const filteredArchitects = useMemo(() => {
    let result = [...architects];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(a => 
        a.name.toLowerCase().includes(q) || 
        a.specialties.some(s => s.toLowerCase().includes(q))
      );
    }

    // Location
    if (filters.location) {
      result = result.filter(a => {
        if (filters.location === 'HCM') return a.location.city.includes('Hồ Chí Minh');
        if (filters.location === 'HN') return a.location.city.includes('Hà Nội');
        if (filters.location === 'DN') return a.location.city.includes('Đà Nẵng');
        return true;
      });
    }

    // Style
    if (filters.style) {
      result = result.filter(a => a.styles.includes(filters.style));
    }

    // Specialties
    if (filters.specialties.length > 0) {
      result = result.filter(a => 
        filters.specialties.every(sp => a.specialties.includes(sp))
      );
    }

    // Experience
    if (filters.experience > 0) {
      result = result.filter(a => a.experienceYears >= filters.experience);
    }

    // Rating
    if (filters.minRating > 0) {
      result = result.filter(a => a.rating >= filters.minRating);
    }

    // Sort
    if (sort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'projects') {
      result.sort((a, b) => b.projectsCount - a.projectsCount);
    } else if (sort === 'experience') {
      result.sort((a, b) => b.experienceYears - a.experienceYears);
    } else if (sort === 'price_asc') {
      result.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sort === 'price_desc') {
      result.sort((a, b) => b.startingPrice - a.startingPrice);
    }

    return result;
  }, [architects, filters, sort]);

  return (
    <ArchitectsContext.Provider value={{ 
      architects, 
      filteredArchitects, 
      filters, 
      updateFilter, 
      toggleSpecialty, 
      clearFilters, 
      sort, 
      setSort, 
      favorites, 
      toggleFavorite 
    }}>
      {children}
    </ArchitectsContext.Provider>
  );
};
