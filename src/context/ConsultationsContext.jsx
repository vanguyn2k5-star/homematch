import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAppContext } from './AppContext';

const ConsultationsContext = createContext();

export const useConsultations = () => useContext(ConsultationsContext);

export const ConsultationsProvider = ({ children }) => {
  const { user } = useAppContext();
  const currentUserId = user?.id || 'user_1';

  const [consultations, setConsultations] = useState(() => {
    const saved = localStorage.getItem('hm_consultations');
    if (saved) return JSON.parse(saved);
    
    // Initial mock data to ensure the UI looks exactly like the user's screenshot
    // but driven by real state instead of hardcoded strings
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const d15 = new Date(today); d15.setDate(15); d15.setHours(9, 0, 0, 0);
    const d15End = new Date(d15); d15End.setHours(10, 0, 0, 0);
    
    const d16 = new Date(today); d16.setDate(16); d16.setHours(14, 0, 0, 0);
    const d16End = new Date(d16); d16End.setHours(15, 30, 0, 0);
    
    const d22 = new Date(today); d22.setDate(22); d22.setHours(16, 0, 0, 0);
    const d22End = new Date(d22); d22End.setHours(17, 0, 0, 0);
    
    const d1 = new Date(today); d1.setDate(1); d1.setHours(10, 0, 0, 0);
    const d2 = new Date(today); d2.setDate(2); d2.setHours(11, 0, 0, 0);
    const d8 = new Date(today); d8.setDate(8); d8.setHours(9, 0, 0, 0);
    
    return [
      {
        id: 'cons_1',
        userId: currentUserId,
        consultantId: 'arc_002', // matches KTS. Lê Hoàng Nam or similar
        consultantName: 'KTS. Nguyễn Minh Tuấn',
        consultantAvatar: 'https://i.pravatar.cc/150?img=11',
        type: 'residential_design',
        typeLabel: 'Tư vấn thiết kế nhà phố',
        status: 'confirmed',
        mode: 'online',
        startAt: d15.toISOString(),
        endAt: d15End.toISOString(),
        durationMinutes: 60,
        meetingUrl: 'https://meet.google.com/abc-xyz',
        createdAt: new Date().toISOString()
      },
      {
        id: 'cons_2',
        userId: currentUserId,
        consultantId: 'arc_001',
        consultantName: 'KTS. Lê Thị Mai',
        consultantAvatar: 'https://i.pravatar.cc/150?img=5',
        type: 'villa_design',
        typeLabel: 'Tư vấn thiết kế biệt thự',
        status: 'confirmed',
        mode: 'offline',
        location: '123 Nguyễn Văn Linh, Quận 7, TP.HCM',
        startAt: d16.toISOString(),
        endAt: d16End.toISOString(),
        durationMinutes: 90,
        createdAt: new Date().toISOString()
      },
      {
        id: 'cons_3',
        userId: currentUserId,
        consultantId: 'arc_003',
        consultantName: 'KTS. Trần Quốc Huy',
        consultantAvatar: 'https://i.pravatar.cc/150?img=12',
        type: 'residential_design',
        typeLabel: 'Tư vấn thiết kế nhà phố',
        status: 'pending',
        mode: 'online',
        startAt: d22.toISOString(),
        endAt: d22End.toISOString(),
        durationMinutes: 60,
        createdAt: new Date().toISOString()
      },
      // Completed items
      { id: 'cons_4', userId: currentUserId, consultantName: 'KTS. Lê Hoàng Nam', typeLabel: 'Tư vấn nội thất', status: 'completed', startAt: d1.toISOString(), endAt: new Date(d1.getTime() + 3600000).toISOString() },
      { id: 'cons_5', userId: currentUserId, consultantName: 'KTS. Trần Minh Đức', typeLabel: 'Tư vấn kiến trúc', status: 'completed', startAt: d2.toISOString(), endAt: new Date(d2.getTime() + 3600000).toISOString() },
      { id: 'cons_6', userId: currentUserId, consultantName: 'KTS. Nguyễn Hoàng Nam', typeLabel: 'Tư vấn phong thủy', status: 'completed', startAt: d8.toISOString(), endAt: new Date(d8.getTime() + 3600000).toISOString() },
      { id: 'cons_7', userId: currentUserId, consultantName: 'KTS. ABC', typeLabel: 'Tư vấn dự toán', status: 'completed', startAt: d1.toISOString(), endAt: new Date(d1.getTime() + 3600000).toISOString() },
      { id: 'cons_8', userId: currentUserId, consultantName: 'KTS. DEF', typeLabel: 'Tư vấn thiết kế', status: 'completed', startAt: d1.toISOString(), endAt: new Date(d1.getTime() + 3600000).toISOString() },
      { id: 'cons_9', userId: currentUserId, consultantName: 'KTS. GHI', typeLabel: 'Tư vấn thiết kế', status: 'completed', startAt: d1.toISOString(), endAt: new Date(d1.getTime() + 3600000).toISOString() },
      { id: 'cons_10', userId: currentUserId, consultantName: 'KTS. JKL', typeLabel: 'Tư vấn thiết kế', status: 'completed', startAt: d1.toISOString(), endAt: new Date(d1.getTime() + 3600000).toISOString() },
      { id: 'cons_11', userId: currentUserId, consultantName: 'KTS. MNO', typeLabel: 'Tư vấn thiết kế', status: 'completed', startAt: d1.toISOString(), endAt: new Date(d1.getTime() + 3600000).toISOString() },
      // Cancelled item
      { id: 'cons_12', userId: currentUserId, consultantName: 'KTS. Lê Hoàng Nam', typeLabel: 'Tư vấn phong thủy', status: 'cancelled', startAt: new Date(today.getTime() + 86400000 * 16).toISOString(), endAt: new Date(today.getTime() + 86400000 * 16 + 3600000).toISOString(), cancellationReason: 'Bận công tác đột xuất' }
    ];
  });

  const [selectedDate, setSelectedDate] = useState(null); // specific Date chosen in Calendar
  const [selectedConsultationId, setSelectedConsultationId] = useState(null); // specific Consultation chosen in List

  useEffect(() => {
    localStorage.setItem('hm_consultations', JSON.stringify(consultations));
  }, [consultations]);

  const addConsultation = (payload) => {
    const newCons = {
      id: `cons_${Date.now()}`,
      userId: currentUserId,
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...payload
    };
    setConsultations(prev => [...prev, newCons]);
    return newCons;
  };

  const updateConsultation = (id, updates) => {
    setConsultations(prev => prev.map(c => c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c));
  };

  const cancelConsultation = (id, reason) => {
    setConsultations(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: 'cancelled',
          cancellationReason: reason || 'Người dùng hủy',
          cancelledAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
      }
      return c;
    }));
  };

  // Get data for the specific tab and date filters
  const getUpcoming = () => consultations.filter(c => c.status === 'pending' || c.status === 'confirmed' || c.status === 'rescheduled').sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
  const getCompleted = () => consultations.filter(c => c.status === 'completed').sort((a, b) => new Date(b.startAt) - new Date(a.startAt));
  const getCancelled = () => consultations.filter(c => c.status === 'cancelled').sort((a, b) => new Date(b.startAt) - new Date(a.startAt));

  return (
    <ConsultationsContext.Provider value={{
      consultations,
      selectedDate,
      setSelectedDate,
      selectedConsultationId,
      setSelectedConsultationId,
      addConsultation,
      updateConsultation,
      cancelConsultation,
      getUpcoming,
      getCompleted,
      getCancelled
    }}>
      {children}
    </ConsultationsContext.Provider>
  );
};
