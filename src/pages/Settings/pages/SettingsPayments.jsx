import React, { useState, useRef, useEffect } from 'react';
import { CreditCard, Plus, Trash2, ChevronDown } from 'lucide-react';
import { useSettings } from '../../../context/SettingsContext';

const VisaIcon = () => (
  <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
    <rect width="32" height="20" rx="4" fill="#1434CB"/>
    <path d="M12.4 13.5L13.8 4.5H16L14.5 13.5H12.4ZM23 4.7C22.6 4.6 21.8 4.4 20.8 4.4C18.6 4.4 17.1 5.5 17.1 7.2C17.1 8.5 18.2 9.2 19 9.6C19.9 10 20.2 10.3 20.2 10.8C20.2 11.5 19.4 11.8 18.7 11.8C17.5 11.8 16.8 11.5 16.2 11.2L15.9 11.1L15.6 13C16.3 13.3 17.5 13.6 18.7 13.6C21 13.6 22.5 12.5 22.5 10.7C22.5 8.4 19.3 8.3 19.3 7.2C19.3 6.8 19.7 6.3 20.7 6.3C21.4 6.3 22 6.5 22.5 6.7L22.6 6.8L23 4.7ZM27.1 13.5H29L27.7 4.5H26C25.5 4.5 25.1 4.8 24.9 5.3L21.3 13.5H23.5L23.9 12.3H26.7L27.1 13.5ZM24.5 10.6L25.6 7.4L26.3 10.6H24.5ZM11.4 4.5L8.2 11.3L7.8 9.3C7.5 8 6 6 4.1 4.9L6 13.5H8.3L11.4 4.5Z" fill="white"/>
  </svg>
);

const MastercardIcon = () => (
  <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
    <rect width="32" height="20" rx="4" fill="#141413"/>
    <circle cx="11.5" cy="10" r="6.5" fill="#EA001B"/>
    <circle cx="20.5" cy="10" r="6.5" fill="#F79E1B"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M16 14.7176C14.5422 13.7226 13.5714 11.9796 13.5714 10C13.5714 8.02035 14.5422 6.2774 16 5.2824C17.4578 6.2774 18.4286 8.02035 18.4286 10C18.4286 11.9796 17.4578 13.7226 16 14.7176Z" fill="#FF5F00"/>
  </svg>
);

const JcbIcon = () => (
  <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
    <rect width="32" height="20" rx="4" fill="#FFFFFF" stroke="#E5E7EB"/>
    <path d="M12.2333 11.6667C12.2333 12.8667 11.1667 13.7333 9.7 13.7333C8.43333 13.7333 7.43333 13 7 12.2667L8.6 11.0667C8.86667 11.4667 9.26667 11.7333 9.76667 11.7333C10.3 11.7333 10.6333 11.4667 10.6333 11.1333C10.6333 10.7333 10.3 10.4667 9.56667 10.2667C8.23333 9.93333 7.23333 9.2 7.23333 7.86667C7.23333 6.73333 8.3 5.8 9.63333 5.8C10.8333 5.8 11.6667 6.4 12.1667 7.06667L10.6333 8.33333C10.3667 7.93333 10.0333 7.73333 9.6 7.73333C9.13333 7.73333 8.8 8 8.8 8.33333C8.8 8.6667 9.13333 8.86667 9.8 9.06667C11.2333 9.4 12.2333 10.2 12.2333 11.6667Z" fill="#0039A6"/>
    <path d="M18.1667 12C18.1667 12.8 17.5 13.7333 16 13.7333C14.4333 13.7333 13.1667 12.5333 13.1667 10C13.1667 7.46667 14.4333 6.26667 16 6.26667C17.3 6.26667 18.0333 7.13333 18.1333 7.73333L16.4333 8.2C16.3333 7.8 16.0333 7.53333 15.6333 7.53333C15.0333 7.53333 14.7333 8.33333 14.7333 10C14.7333 11.6667 15.0333 12.4667 15.6333 12.4667C16 12.4667 16.3333 12.1333 16.4 11.7333L18.1667 12Z" fill="#E60012"/>
    <path d="M23.1667 11.2C23.1667 12.6667 22.1 13.7333 20.3 13.7333H19V6.26667H20.3C22 6.26667 22.9667 7.2 22.9667 8.6C22.9667 9.4 22.5667 10 21.9667 10.3333C22.6333 10.6667 23.1667 11.1333 23.1667 11.2ZM21.5667 8.66667C21.5667 7.86667 21.1667 7.53333 20.3667 7.53333H20.1667V9.66667H20.3667C21.1667 9.66667 21.5667 9.33333 21.5667 8.66667ZM21.7333 11.2667C21.7333 10.4667 21.3333 10.1333 20.5 10.1333H20.1667V12.4H20.5C21.3333 12.4 21.7333 12.0667 21.7333 11.2667Z" fill="#007A3E"/>
  </svg>
);

const cardTypes = [
  { id: 'visa', label: 'Visa', icon: <VisaIcon /> },
  { id: 'mastercard', label: 'Mastercard', icon: <MastercardIcon /> },
  { id: 'jcb', label: 'JCB', icon: <JcbIcon /> },
];

const SettingsPayments = () => {
  const { paymentMethods, setPaymentMethods, showToast, saveWithDelay, saving } = useSettings();
  const [isAdding, setIsAdding] = useState(false);
  const [newCard, setNewCard] = useState({ type: 'visa', last4: '', name: '' });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAdd = () => {
    if (!newCard.last4 || newCard.last4.length !== 4 || !newCard.name.trim()) {
      return showToast('Vui lòng điền đầy đủ thông tin!', 'error');
    }
    saveWithDelay(() => {
      const method = {
        id: Date.now(),
        type: newCard.type,
        last4: newCard.last4,
        name: newCard.name,
        isDefault: paymentMethods.length === 0,
        addedAt: new Date().toISOString(),
      };
      setPaymentMethods(prev => [...prev, method]);
      setIsAdding(false);
      setNewCard({ type: 'visa', last4: '', name: '' });
    }, 'Đã thêm phương thức thanh toán!');
  };

  const handleRemove = (id) => {
    saveWithDelay(() => {
      setPaymentMethods(prev => prev.filter(p => p.id !== id));
    }, 'Đã xóa phương thức thanh toán!');
  };

  const handleSetDefault = (id) => {
    saveWithDelay(() => {
      setPaymentMethods(prev => prev.map(p => ({ ...p, isDefault: p.id === id })));
    }, 'Đã đặt làm mặc định!');
  };

  return (
    <div className="set-page">
      <div className="set-page-header">
        <h1 className="set-page-title">Thanh toán</h1>
        <p className="set-page-desc">Quản lý phương thức thanh toán đã lưu</p>
      </div>

      <div className="set-card">
        <h2 className="set-card-title">Phương thức thanh toán</h2>
        <div className="set-list">
          {paymentMethods.length === 0 && !isAdding && (
            <div className="set-item" style={{ justifyContent: 'center', padding: '32px', color: '#94A3B8' }}>
              Chưa có phương thức thanh toán nào được lưu
            </div>
          )}

          {paymentMethods.map(pm => (
            <div key={pm.id} className="set-item">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', background: '#F1F5F9', borderRadius: '8px' }}>
                {cardTypes.find(c => c.id === pm.type)?.icon || <CreditCard size={20} className="text-blue" />}
              </div>
              <div className="set-info">
                <h4 className="set-item-title">{cardTypes.find(c => c.id === pm.type)?.label || 'Thẻ'} •••• {pm.last4}</h4>
                <p className="set-item-desc">{pm.name}</p>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                {pm.isDefault ? (
                  <span className="set-badge set-badge-green">Mặc định</span>
                ) : (
                  <button className="set-btn set-btn-outline" style={{ fontSize: '12px', padding: '4px 10px' }} onClick={() => handleSetDefault(pm.id)}>
                    Đặt mặc định
                  </button>
                )}
                <button className="set-btn set-btn-danger" style={{ fontSize: '12px', padding: '4px 10px' }} onClick={() => handleRemove(pm.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {isAdding ? (
          <div style={{ padding: '16px 24px', borderTop: '1px solid #F1F5F9' }}>
            <div className="set-input-group" ref={dropdownRef} style={{ position: 'relative' }}>
              <label>Loại thẻ</label>
              <div 
                className="set-input" 
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: 'var(--bg-card, #FFF)', border: '1px solid var(--border-color, #E5E7EB)' }}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {cardTypes.find(c => c.id === newCard.type)?.icon}
                  <span>{cardTypes.find(c => c.id === newCard.type)?.label}</span>
                </div>
                <ChevronDown size={16} color="#64748B" />
              </div>
              
              {isDropdownOpen && (
                <div style={{ 
                  position: 'absolute', top: '100%', left: 0, right: 0, 
                  background: 'var(--bg-card, #FFF)', border: '1px solid var(--border-color, #E5E7EB)', 
                  borderRadius: '8px', marginTop: '4px', zIndex: 10, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                }}>
                  {cardTypes.map(card => (
                    <div 
                      key={card.id}
                      style={{ 
                        padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '8px', 
                        cursor: 'pointer', borderBottom: card.id !== 'jcb' ? '1px solid var(--border-color, #F1F5F9)' : 'none',
                        background: newCard.type === card.id ? 'var(--bg-light, #F8FAFC)' : 'transparent'
                      }}
                      onClick={() => {
                        setNewCard(p => ({ ...p, type: card.id }));
                        setIsDropdownOpen(false);
                      }}
                    >
                      {card.icon}
                      <span>{card.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="set-input-group">
              <label>4 số cuối thẻ</label>
              <input className="set-input" maxLength={4} placeholder="VD: 1234" value={newCard.last4} onChange={e => setNewCard(p => ({ ...p, last4: e.target.value.replace(/\D/g, '') }))} />
            </div>
            <div className="set-input-group">
              <label>Tên chủ thẻ</label>
              <input className="set-input" placeholder="NGUYEN VAN AN" value={newCard.name} onChange={e => setNewCard(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button className="set-btn set-btn-primary" onClick={handleAdd} disabled={saving}>{saving ? 'Đang lưu...' : 'Thêm thẻ'}</button>
              <button className="set-btn set-btn-secondary" onClick={() => setIsAdding(false)}>Hủy</button>
            </div>
          </div>
        ) : (
          <div className="set-actions">
            <button className="set-btn set-btn-outline" onClick={() => setIsAdding(true)} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Plus size={16} /> Thêm phương thức thanh toán
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPayments;
