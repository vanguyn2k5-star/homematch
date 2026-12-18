import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { properties as mockProperties } from '../data/mockProperties';
import { mockLands } from '../data/mockLands';
import { mockArchitects } from '../data/mockArchitects';

const FindMyHomeContext = createContext();

export const useFindMyHome = () => {
  const context = useContext(FindMyHomeContext);
  if (!context) {
    throw new Error('useFindMyHome must be used within a FindMyHomeProvider');
  }
  return context;
};

const DEFAULT_PROFILE = {
  purpose: 'NhaThietKe', // 'NhaThietKe' | 'Dat'
  location: 'HCM', // 'HCM', 'HN'
  district: 'all',
  ward: 'all',
  areaMin: 5,
  areaMax: 20,
  budgetRange: '2-3', // '2-3', '3-5', '5-10', '10+'
  floors: '3',
  floorArea: '', // '150 - 200'
  beds: 3,
  baths: 3,
  features: {
    livingRoom: true,
    kitchen: true,
    workspace: true,
    worshipRoom: true,
    rooftop: true,
    garage: true,
  },
  selectedStyle: 'modern',
  priorities: ['gara'],
  timeline: '6-12',
  description: ''
};

// Hàm tính matching score
const calculateMatchScore = (item, profile, type) => {
  let score = 100;
  let reasons = [];

  // Vị trí
  if (item.location && item.location.includes(profile.location === 'HCM' ? 'TP.HCM' : 'Hà Nội')) {
    reasons.push('Vị trí phù hợp');
  } else {
    score -= 20;
  }

  // Budget
  const budgetRangeMap = {
    '2-3': [2e9, 3e9],
    '3-5': [3e9, 5e9],
    '5-10': [5e9, 10e9],
    '10+': [10e9, 999e9],
  };
  const targetBudget = budgetRangeMap[profile.budgetRange] || [0, 999e9];
  const itemPrice = item.price; // assuming price is a number
  if (itemPrice >= targetBudget[0] && itemPrice <= targetBudget[1]) {
    reasons.push('Ngân sách phù hợp');
  } else {
    score -= 25;
  }

  // Dành riêng cho nhà
  if (type === 'property') {
    // Bedrooms
    if (item.bedrooms === profile.beds) {
      reasons.push('Số phòng ngủ hoàn hảo');
    } else if (item.bedrooms >= profile.beds) {
      reasons.push('Dư phòng ngủ');
      score -= 5;
    } else {
      score -= 15;
    }

    // Bathrooms
    if (item.bathrooms < profile.baths) {
      score -= 10;
    }

    // Style
    if (item.style && item.style.toLowerCase() === profile.selectedStyle.toLowerCase()) {
      reasons.push('Đúng phong cách thiết kế');
      score += 5; // Bonus
    } else {
      score -= 10;
    }
  }

  // Dành riêng cho đất
  if (type === 'land') {
    const minArea = profile.areaMin * profile.areaMax; // Rough target
    if (item.area >= minArea * 0.8 && item.area <= minArea * 1.5) {
      reasons.push('Diện tích đất tương đối phù hợp');
    } else {
      score -= 20;
    }
  }

  // Giới hạn max 100
  score = Math.min(100, Math.max(0, score));
  return { score, reasons };
};

export const FindMyHomeProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Khởi tạo state từ localStorage hoặc mặc định
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('fmh_profile');
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch (error) {
      return DEFAULT_PROFILE;
    }
  });

  const [results, setResults] = useState({
    properties: [],
    lands: [],
    architects: []
  });
  
  const [isMatching, setIsMatching] = useState(false);

  // Sync from URL query params (nếu có truyền từ AI hoặc trang khác)
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    let hasUpdates = false;
    const newProfile = { ...profile };

    const locationParam = searchParams.get('location');
    if (locationParam) {
      newProfile.location = locationParam;
      hasUpdates = true;
    }
    
    // Đọc thêm các params khác ở đây nếu cần

    if (hasUpdates) {
      setProfile(newProfile);
    }
  }, [location.search]);

  // Lưu state vào localStorage mỗi khi profile thay đổi
  useEffect(() => {
    localStorage.setItem('fmh_profile', JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (key, value) => {
    setProfile(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const updateFeature = (feature, value) => {
    setProfile(prev => ({
      ...prev,
      features: {
        ...prev.features,
        [feature]: value
      }
    }));
  };

  const togglePriority = (id) => {
    setProfile(prev => {
      const isSelected = prev.priorities.includes(id);
      let newPriorities;
      if (isSelected) {
        newPriorities = prev.priorities.filter(p => p !== id);
      } else {
        if (prev.priorities.length < 3) {
          newPriorities = [...prev.priorities, id];
        } else {
          newPriorities = prev.priorities;
        }
      }
      return { ...prev, priorities: newPriorities };
    });
  };

  const runMatching = () => {
    setIsMatching(true);
    
    setTimeout(() => {
      // Matching Properties
      const scoredProperties = mockProperties.map(item => {
        const { score, reasons } = calculateMatchScore(item, profile, 'property');
        return { ...item, matchScore: score, matchReasons: reasons };
      }).sort((a, b) => b.matchScore - a.matchScore);

      // Matching Lands
      const scoredLands = mockLands.map(item => {
        const { score, reasons } = calculateMatchScore(item, profile, 'land');
        return { ...item, matchScore: score, matchReasons: reasons };
      }).sort((a, b) => b.matchScore - a.matchScore);

      // Architects: Lấy random top Architects cho phù hợp
      const scoredArchitects = [...mockArchitects].slice(0, 5);

      setResults({
        properties: scoredProperties,
        lands: scoredLands,
        architects: scoredArchitects
      });
      setIsMatching(false);

      // Cập nhật URL để user có thể share
      const params = new URLSearchParams();
      params.set('location', profile.location);
      navigate(`/find-my-home?${params.toString()}`, { replace: true });

    }, 1500); // Giả lập AI processing time
  };

  const clearAll = () => {
    setProfile(DEFAULT_PROFILE);
    setResults({ properties: [], lands: [], architects: [] });
    navigate('/find-my-home', { replace: true });
  };

  return (
    <FindMyHomeContext.Provider value={{
      profile,
      updateProfile,
      updateFeature,
      togglePriority,
      runMatching,
      results,
      isMatching,
      clearAll
    }}>
      {children}
    </FindMyHomeContext.Provider>
  );
};
