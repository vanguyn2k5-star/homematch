import React, { useState } from 'react';
import './ConsultationSchedule.css';

const ConsultationSchedule = () => {
  const [selectedDate, setSelectedDate] = useState(20);
  const [selectedTime, setSelectedTime] = useState(null);

  const daysOfWeek = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  
  // Generating a simple array for the calendar grid based on the image
  // It starts on Wed (T4) with day 1.
  const calendarGrid = [
    [null, null, 1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10, 11, 12],
    [13, 14, 15, 16, 17, 18, 19],
    [20, 21, 22, 23, 24, 25, 26],
    [27, 28, 29, 30, 31, null, null]
  ];

  const timeSlots = ['09:00', '10:00', '14:00', '15:00', '19:00'];

  return (
    <div className="architect-section consultation-schedule-section">
      <div className="architect-section-title">
        Lịch tư vấn
        <span className="view-all">Xem lịch khác <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
      </div>
      
      <div className="calendar-header">
        <button className="calendar-nav-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
        </button>
        <div className="calendar-current-month">
          Tháng 5 2024
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </div>
        <button className="calendar-nav-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      </div>
      
      <div className="calendar-grid">
        <div className="calendar-row header-row">
          {daysOfWeek.map(day => (
            <div key={day} className="calendar-cell day-name">{day}</div>
          ))}
        </div>
        
        {calendarGrid.map((row, rowIndex) => (
          <div key={rowIndex} className="calendar-row">
            {row.map((day, colIndex) => (
              <div 
                key={`${rowIndex}-${colIndex}`} 
                className={`calendar-cell ${day ? 'date-cell' : 'empty-cell'} ${day === selectedDate ? 'selected' : ''}`}
                onClick={() => day && setSelectedDate(day)}
              >
                {day || ''}
              </div>
            ))}
          </div>
        ))}
      </div>
      
      <div className="time-selection">
        <h4 className="time-title">Chọn khung giờ</h4>
        <div className="time-slots">
          {timeSlots.map(time => (
            <button 
              key={time} 
              className={`time-slot-btn ${selectedTime === time ? 'selected' : ''}`}
              onClick={() => setSelectedTime(time)}
            >
              {time}
            </button>
          ))}
        </div>
      </div>
      
      <button className="btn-book-consultation" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
        Đặt lịch tư vấn
      </button>
    </div>
  );
};

export default ConsultationSchedule;
