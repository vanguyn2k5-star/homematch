import React from 'react';
import { Home, Pickaxe, PenTool, ArrowRight, ShieldCheck } from 'lucide-react';
import './FinancialCompare.css';

const FinancialCompare = () => {
  const options = [
    {
      id: 1,
      icon: Home,
      title: 'Mua nhà',
      cost: '2.8 - 3 tỷ',
      score: 96
    },
    {
      id: 2,
      icon: Pickaxe,
      title: 'Mua đất + xây nhà',
      cost: '2.9 tỷ (1.5 tỷ + 1.4 tỷ)',
      score: 89
    },
    {
      id: 3,
      icon: PenTool,
      title: 'Mua thiết kế riêng',
      cost: 'Linh hoạt',
      score: 85
    }
  ];

  return (
    <div className="financial-compare-card">
      <div className="fc-header">
        <div className="fc-title-group">
          <ShieldCheck size={20} className="text-blue" />
          <h2 className="fc-title">So sánh phương án tài chính</h2>
        </div>
      </div>
      <p className="fc-desc">Để bạn dễ dàng lựa chọn phương án phù hợp với ngân sách và mục tiêu.</p>
      
      <div className="fc-table-header">
        <div className="fc-col-1">Phương án</div>
        <div className="fc-col-2">Chi phí ước tính</div>
        <div className="fc-col-3">Điểm phù hợp</div>
      </div>
      
      <div className="fc-list">
        {options.map((opt) => (
          <div className="fc-item" key={opt.id}>
            <div className="fc-col-1">
              <div className="fc-opt-title">
                <opt.icon size={16} className="text-blue" />
                <span>{opt.title}</span>
              </div>
            </div>
            <div className="fc-col-2">
              <span className="fc-cost">{opt.cost}</span>
            </div>
            <div className="fc-col-3">
              <div className="fc-score-bar-wrap">
                <span className="fc-score-val">{opt.score}%</span>
                <div className="fc-score-track">
                  <div className="fc-score-fill" style={{ width: `${opt.score}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="fc-action-btn" onClick={(e) => { e.preventDefault(); window.location.href='/mua-nha/1'; }}>
        Xem chi tiết so sánh <ArrowRight size={14} />
      </button>
    </div>
  );
};

export default FinancialCompare;
