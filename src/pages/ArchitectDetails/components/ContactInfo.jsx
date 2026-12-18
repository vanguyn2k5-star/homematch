import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import './ContactInfo.css';

const ContactInfo = ({ architect }) => {
  const navigate = useNavigate();
  
  if (!architect) return null;

  return (
    <div className="ad-card">
      <h3 className="ad-card-title">Thông tin liên hệ</h3>
      
      <div className="contact-list">
        {architect.contact?.phone && (
          <div className="contact-item">
            <Phone size={16} className="text-muted" />
            <a href={`tel:${architect.contact.phone}`} style={{ color: 'inherit', textDecoration: 'none' }}>{architect.contact.phone}</a>
          </div>
        )}
        {architect.contact?.email && (
          <div className="contact-item">
            <Mail size={16} className="text-muted" />
            <a href={`mailto:${architect.contact.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>{architect.contact.email}</a>
          </div>
        )}
        {!architect.contact?.email && !architect.contact?.phone && (
          <>
            <div className="contact-item">
              <Phone size={16} className="text-muted" />
              <a href="tel:0901234567" style={{ color: 'inherit', textDecoration: 'none' }}>0901 234 567</a>
            </div>
            <div className="contact-item">
              <Mail size={16} className="text-muted" />
              <a href={`mailto:contact@${architect.slug}.vn`} style={{ color: 'inherit', textDecoration: 'none' }}>contact@{architect.slug}.vn</a>
            </div>
          </>
        )}
        <div className="contact-item">
          <MapPin size={16} className="text-muted" />
          <span>{architect.location.city}</span>
        </div>
        <div className="contact-item">
          <Clock size={16} className="text-muted" />
          <span>8:00 - 17:00 (T2 - T7)</span>
        </div>
      </div>
      
      <div className="contact-actions">
        <button 
          className="contact-btn primary" 
          onClick={(e) => { 
            e.preventDefault(); 
            const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150);
            
            // Redirect sang form tư vấn với data architect
            navigate('/yeu-cau-tu-van', { 
              state: { architectId: architect.id, architectName: architect.name } 
            });
          }}
        >
          Yêu cầu tư vấn
        </button>
        <button className="contact-btn outline" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
          <MessageSquare size={16} /> Nhắn tin
        </button>
      </div>
    </div>
  );
};

export default ContactInfo;
