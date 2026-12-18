import React, { useState } from 'react';
import { Video, Mic, MessageSquare, Paperclip, CheckCircle2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ConsultationTools.css';

const tools = [
  { icon: Video, label: 'Video call', action: 'alert', message: 'Để gọi Video, vui lòng chọn một lịch hẹn trong tab "Sắp tới" và bấm Tham gia cuộc gọi.' },
  { icon: Mic, label: 'Voice call', action: 'alert', message: 'Để gọi Voice, vui lòng chọn một lịch hẹn trong tab "Sắp tới" và tắt camera.' },
  { icon: MessageSquare, label: 'Chat trực tuyến', action: 'navigate', route: '/dashboard/tin-nhan' },
  { icon: Paperclip, label: 'Chia sẻ file / bản vẽ', action: 'alert', message: 'Bạn có thể đính kèm tài liệu, bản vẽ kỹ thuật trực tiếp trong phòng chat.' }
];

const ConsultationTools = () => {
  const navigate = useNavigate();
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleToolClick = (tool) => {
    if (tool.action === 'navigate') {
      navigate(tool.route);
    } else {
      setAlertMessage(tool.message);
      setAlertModalOpen(true);
    }
  };

  return (
    <div className="cm-card">
      <h3 className="cm-card-title">Công cụ tư vấn</h3>
      
      <div className="cm-tools-list">
        {tools.map((tool, idx) => (
          <div key={idx} className="cm-tool-item" onClick={() => handleToolClick(tool)} style={{ cursor: 'pointer' }}>
            <div className="cm-tool-icon-wrap">
              <tool.icon size={16} className="text-blue" />
            </div>
            <span className="cm-tool-label">{tool.label}</span>
          </div>
        ))}
      </div>

      {/* Alert Modal */}
      {alertModalOpen && (
        <div className="cm-modal-overlay">
          <div className="cm-modal-content">
            <button className="cm-modal-close" onClick={() => setAlertModalOpen(false)}>
              <X size={20} />
            </button>
            <div className="cm-modal-icon info">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="cm-modal-title">Hướng dẫn</h3>
            <p className="cm-modal-desc">{alertMessage}</p>
            <div className="cm-modal-actions" style={{ justifyContent: 'center' }}>
              <button className="cm-modal-btn confirm" onClick={() => setAlertModalOpen(false)}>Đã hiểu</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsultationTools;
