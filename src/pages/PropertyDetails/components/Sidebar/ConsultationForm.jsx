import React, { useState } from 'react';
import { Mail, CalendarDays, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../../context/AppContext';
import './ConsultationForm.css';

const ConsultationForm = ({ property }) => {
  const navigate = useNavigate();
  const { addToast } = useAppContext();
  const [bookingStatus, setBookingStatus] = useState('idle');

  const handleConsult = () => {
    navigate('/yeu-cau-tu-van', {
      state: {
        propertyId: property?.id,
        propertyTitle: property?.title,
        propertyType: property?.category,
        location: property?.location,
        price: property?.price
      }
    });
  };

  const handleBooking = () => {
    setBookingStatus('loading');
    setTimeout(() => {
      setBookingStatus('success');
      if (addToast) {
        addToast({
          title: 'Đặt lịch thành công',
          message: 'Chuyên viên sẽ liên hệ với bạn trong vòng 24h để chốt giờ.',
          type: 'success'
        });
      }
      setTimeout(() => setBookingStatus('idle'), 3000);
    }, 1500);
  };
  return (
    <div className="pd-block">
      <h3 className="pd-block-title" style={{ marginBottom: '8px' }}>Bạn muốn căn này?</h3>
      <p className="pd-consult-desc">
        Gửi yêu cầu để được tư vấn chi tiết về căn nhà này.
      </p>

      <div className="pd-consult-actions">
        <button className="pd-btn-orange" onClick={handleConsult}>
          <Mail size={16} /> Gửi yêu cầu tư vấn
        </button>
        <button className="pd-btn-outline" onClick={handleBooking} disabled={bookingStatus !== 'idle'}>
          {bookingStatus === 'idle' && <><CalendarDays size={16} /> Đặt lịch xem nhà mẫu</>}
          {bookingStatus === 'loading' && 'Đang xử lý...'}
          {bookingStatus === 'success' && <><CheckCircle size={16} color="#10B981" /> Đã gửi yêu cầu</>}
        </button>
      </div>
    </div>
  );
};

export default ConsultationForm;
