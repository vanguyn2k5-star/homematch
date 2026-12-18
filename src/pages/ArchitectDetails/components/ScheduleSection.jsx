import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, ArrowRight, Package, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ScheduleSection.css';

const ScheduleSection = ({ architect }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedTime, setSelectedTime] = useState('09:00 - 10:00');
  const [pendingService, setPendingService] = useState(null);
  const navigate = useNavigate();

  // Check for pending service booking from ServicesSection
  useEffect(() => {
    const checkPending = () => {
      const raw = localStorage.getItem('pending_service_booking');
      if (raw) {
        const data = JSON.parse(raw);
        if (data.architectId === architect?.id) {
          setPendingService(data);
        }
      }
    };
    checkPending();

    window.addEventListener('storage', checkPending);
    window.addEventListener('service-selected', checkPending);
    const interval = setInterval(checkPending, 300);

    return () => {
      window.removeEventListener('storage', checkPending);
      window.removeEventListener('service-selected', checkPending);
      clearInterval(interval);
    };
  }, [architect?.id]);

  // Reset selected date if month/year changes and selected date is invalid
  useEffect(() => {
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    if (selectedDate > daysInMonth) {
      setSelectedDate(daysInMonth);
    }
  }, [selectedMonth, selectedYear]);

  if (!architect) return null;

  const handlePrevMonth = () => {
    setSelectedMonth(prev => {
      if (prev === 0) {
        setSelectedYear(y => y - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setSelectedMonth(prev => {
      if (prev === 11) {
        setSelectedYear(y => y + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  const handleClearPending = () => {
    localStorage.removeItem('pending_service_booking');
    setPendingService(null);
  };

  const handleBooking = () => {
    const existing = JSON.parse(localStorage.getItem('user_bookings') || '[]');
    const newBooking = {
      id: `booking-${Date.now()}`,
      architectId: architect.id,
      architectName: architect.name,
      date: `${selectedYear}-${(selectedMonth + 1).toString().padStart(2, '0')}-${selectedDate.toString().padStart(2, '0')}`,
      time: selectedTime,
      status: 'pending',
      ...(pendingService ? {
        serviceId: pendingService.serviceId,
        serviceName: pendingService.serviceName,
        servicePrice: pendingService.servicePrice,
        serviceDuration: pendingService.serviceDuration,
      } : {})
    };
    localStorage.setItem('user_bookings', JSON.stringify([...existing, newBooking]));
    localStorage.removeItem('pending_service_booking');
    navigate('/quan-ly-tu-van');
  };

  // Calendar logic
  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month, year) => {
    let day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1;
  };

  const daysInCurrentMonth = getDaysInMonth(selectedMonth, selectedYear);
  const firstDay = getFirstDayOfMonth(selectedMonth, selectedYear);
  
  const prevMonthNum = selectedMonth === 0 ? 11 : selectedMonth - 1;
  const prevYearNum = selectedMonth === 0 ? selectedYear - 1 : selectedYear;
  const daysInPrevMonth = getDaysInMonth(prevMonthNum, prevYearNum);

  const prevMonthDays = [];
  for (let i = 0; i < firstDay; i++) {
    prevMonthDays.unshift(daysInPrevMonth - i);
  }

  const currentMonthDays = Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1);

  const today = new Date();
  const isPastDate = (day) => {
    if (selectedYear < today.getFullYear()) return true;
    if (selectedYear === today.getFullYear() && selectedMonth < today.getMonth()) return true;
    if (selectedYear === today.getFullYear() && selectedMonth === today.getMonth() && day < today.getDate()) return true;
    return false;
  };

  return (
    <div id="schedule-section" className="ad-card">
      <h3 className="ad-card-title">Lịch trống</h3>

      {pendingService && (
        <div className="pending-service-banner">
          <Package size={16} />
          <span>Đặt lịch cho: <strong>{pendingService.serviceName}</strong></span>
          <button className="pending-dismiss" onClick={handleClearPending} title="Bỏ chọn dịch vụ">
            <X size={14} />
          </button>
        </div>
      )}
      
      <div className="schedule-layout">
        <div className="schedule-calendar">
          <div className="cal-header">
            <ChevronLeft size={16} className="text-muted" style={{ cursor: 'pointer' }} onClick={handlePrevMonth} />
            <span className="cal-month">Tháng {selectedMonth + 1}, {selectedYear}</span>
            <ChevronRight size={16} className="text-muted" style={{ cursor: 'pointer' }} onClick={handleNextMonth} />
          </div>
          
          <div className="cal-days-header">
            <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
          </div>
          
          <div className="cal-grid">
            {prevMonthDays.map(day => (
              <span key={`prev-${day}`} className="cal-day muted">{day}</span>
            ))}
            
            {currentMonthDays.map(day => {
              const disabled = isPastDate(day);
              return (
                <span 
                  key={`curr-${day}`} 
                  className={`cal-day ${selectedDate === day && !disabled ? 'active' : ''} ${disabled ? 'disabled muted' : ''}`}
                  onClick={() => !disabled && setSelectedDate(day)}
                  style={{ cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.3 : 1 }}
                >
                  {day}
                </span>
              );
            })}
          </div>
        </div>
        
        <div className="schedule-slots">
          <h4 className="slots-title">Các khung giờ có sẵn (Ngày {selectedDate.toString().padStart(2, '0')}/{((selectedMonth + 1).toString().padStart(2, '0'))})</h4>
          
          <div className="slots-list">
            {['09:00 - 10:00', '10:30 - 11:30', '13:30 - 14:30', '15:00 - 16:00'].map(time => (
              <label key={time} className="slot-item">
                <input 
                  type="radio" 
                  name="time_slot" 
                  checked={selectedTime === time}
                  onChange={() => setSelectedTime(time)}
                />
                <div className="slot-box">
                  <Clock size={14} className="slot-icon" />
                  <span>{time}</span>
                </div>
              </label>
            ))}
          </div>
          
          <button 
            className="book-schedule-btn" 
            onClick={handleBooking}
          >
            Đặt lịch tư vấn <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleSection;
