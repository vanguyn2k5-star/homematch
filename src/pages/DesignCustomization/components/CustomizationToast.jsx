import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import './CustomizationToast.css';

const CustomizationToast = ({ toasts, removeToast }) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="dc-toast-container">
      {toasts.map(toast => {
        const icon = toast.type === 'success' 
          ? <CheckCircle2 size={20} /> 
          : toast.type === 'warning' 
          ? <AlertTriangle size={20} /> 
          : <Info size={20} />;

        return (
          <div key={toast.id} className={`dc-toast-item ${toast.type || 'info'}`}>
            <div className="dc-toast-icon-wrap">
              {icon}
            </div>
            <div className="dc-toast-body">
              <h5 className="dc-toast-title">{toast.title || (toast.type === 'success' ? 'Thành công' : 'Thông báo')}</h5>
              <p className="dc-toast-desc">{toast.message}</p>
            </div>
            <button 
              className="dc-toast-close" 
              onClick={() => removeToast(toast.id)}
              aria-label="Đóng"
            >
              <X size={16} />
            </button>
            <div className="dc-toast-progress">
              <div 
                className="dc-toast-bar" 
                style={{ animationDuration: `${toast.duration || 3200}ms` }} 
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CustomizationToast;
