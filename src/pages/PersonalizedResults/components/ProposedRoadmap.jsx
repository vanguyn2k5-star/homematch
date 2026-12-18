import React from 'react';
import { Route, CheckCircle2, Search, Building, CreditCard, ClipboardList } from 'lucide-react';
import './ProposedRoadmap.css';

const ProposedRoadmap = () => {
  const steps = [
    {
      id: 1,
      icon: Search,
      title: 'Chọn khu vực',
      desc: 'Tìm hiểu và chọn khu vực phù hợp nhất',
      time: '1-2 tuần',
      status: 'active'
    },
    {
      id: 2,
      icon: Building,
      title: 'Xem bất động sản',
      desc: 'Duyệt các lựa chọn nhà/đất phù hợp',
      time: '1-3 tuần',
      status: 'pending'
    },
    {
      id: 3,
      icon: CheckCircle2,
      title: 'Đặt tư vấn',
      desc: 'Kết nối chuyên gia, tư vấn chi tiết',
      time: '1-2 tuần',
      status: 'pending'
    },
    {
      id: 4,
      icon: CreditCard,
      title: 'Thanh toán',
      desc: 'Hoàn tất thủ tục pháp lý',
      time: '1-4 tuần',
      status: 'pending'
    },
    {
      id: 5,
      icon: ClipboardList,
      title: 'Quản lý dự án',
      desc: 'Theo dõi tiến độ và nhận bàn giao',
      time: 'Theo thời gian',
      status: 'pending'
    }
  ];

  return (
    <div className="proposed-roadmap-card">
      <div className="pr-roadmap-header">
        <Route size={20} className="text-blue" />
        <h2 className="pr-roadmap-title">Lộ trình đề xuất</h2>
      </div>

      <div className="roadmap-timeline">
        {steps.map((step, index) => (
          <div className={`roadmap-step ${step.status}`} key={step.id}>
            <div className="step-marker">
              <div className="step-icon-wrap">
                <step.icon size={14} className="step-icon" />
              </div>
              {index < steps.length - 1 && <div className="step-line"></div>}
            </div>
            
            <div className="step-content">
              <div className="step-header">
                <div className="step-num">{step.id}</div>
                <h4 className="step-title">{step.title}</h4>
              </div>
              <p className="step-desc">{step.desc}</p>
            </div>
            
            <div className="step-time">
              <span>{step.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProposedRoadmap;
