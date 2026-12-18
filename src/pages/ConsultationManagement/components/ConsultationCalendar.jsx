import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useConsultations } from '../../../context/ConsultationsContext';
import './ConsultationCalendar.css';

const ConsultationCalendar = () => {
  const { consultations, selectedDate, setSelectedDate } = useConsultations();
  
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const startDayOfMonth = (year, month) => {
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1; // Map Sunday (0) to 6, Monday (1) to 0, etc.
  };

  const getCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const numDays = daysInMonth(year, month);
    const startDay = startDayOfMonth(year, month);
    
    const prevMonthDays = daysInMonth(year, month - 1);
    
    const days = [];
    
    // Previous month filler days
    for (let i = startDay - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonthDays - i),
        isCurrentMonth: false,
        isMuted: true
      });
    }
    
    // Current month days
    for (let i = 1; i <= numDays; i++) {
      days.push({
        date: new Date(year, month, i),
        isCurrentMonth: true,
        isMuted: false
      });
    }
    
    // Next month filler days (fill up to 42 cells for 6 rows)
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({
        date: new Date(year, month + 1, i),
        isCurrentMonth: false,
        isMuted: true
      });
    }
    
    return days;
  };

  const handlePrevMonth = (e) => {
    if(e) e.preventDefault();
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = (e) => {
    if(e) e.preventDefault();
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleDateClick = (date) => {
    if (selectedDate && date.toDateString() === selectedDate.toDateString()) {
      setSelectedDate(null); // toggle off
    } else {
      setSelectedDate(date);
    }
  };

  const calendarDays = useMemo(() => getCalendarDays(), [currentDate]);

  // Map consultations to dates for indicators
  const getEventDots = (date) => {
    const dString = date.toDateString();
    const dayConsultations = consultations.filter(c => new Date(c.startAt).toDateString() === dString);
    
    if (dayConsultations.length === 0) return null;
    
    const hasUpcoming = dayConsultations.some(c => ['pending', 'confirmed', 'rescheduled'].includes(c.status));
    const hasCompleted = dayConsultations.some(c => c.status === 'completed');
    const hasCancelled = dayConsultations.some(c => c.status === 'cancelled');

    return (
      <div className="cal-dots" style={{ display: 'flex', gap: '2px', justifyContent: 'center', marginTop: '2px' }}>
        {hasUpcoming && <span className="dot blue"></span>}
        {hasCompleted && <span className="dot green"></span>}
        {hasCancelled && <span className="dot orange"></span>}
      </div>
    );
  };
  return (
    <div className="cm-card cm-calendar-card">
      <h3 className="cm-card-title">Lịch tư vấn của tôi</h3>
      
      <div className="cm-cal-header">
        <button className="cm-cal-nav" onClick={handlePrevMonth}><ChevronLeft size={16} /></button>
        <span className="cm-cal-month">Tháng {currentDate.getMonth() + 1}, {currentDate.getFullYear()}</span>
        <button className="cm-cal-nav" onClick={handleNextMonth}><ChevronRight size={16} /></button>
      </div>
      
      <div className="cm-cal-grid-header">
        <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
      </div>
      
      <div className="cm-cal-grid">
        {calendarDays.map((day, idx) => {
          const isSelected = selectedDate && day.date.toDateString() === selectedDate.toDateString();
          const dots = getEventDots(day.date);
          const hasEventClass = dots ? 'has-event' : '';
          const mutedClass = day.isMuted ? 'muted' : '';
          const activeClass = isSelected ? 'active' : '';

          return (
            <div 
              key={idx} 
              className={`cm-cal-day ${mutedClass} ${hasEventClass} ${activeClass}`}
              onClick={() => handleDateClick(day.date)}
              style={{ cursor: 'pointer' }}
            >
              <span className="day-num">{day.date.getDate()}</span>
              {dots}
            </div>
          );
        })}
      </div>
      
      <div className="cm-cal-legend">
        <div className="legend-item"><span className="dot blue"></span> Có lịch hẹn</div>
        <div className="legend-item"><span className="dot green"></span> Đã hoàn thành</div>
        <div className="legend-item"><span className="dot orange"></span> Đã hủy</div>
      </div>
    </div>
  );
};

export default ConsultationCalendar;
