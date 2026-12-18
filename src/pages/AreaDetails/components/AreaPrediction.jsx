import React from 'react';
import { Bot, TrendingUp, Building2, ChevronRight, Bus, Cpu, Landmark, Home as HomeIcon } from 'lucide-react';
import './AreaPrediction.css';

const AreaPrediction = () => {
  return (
    <div className="area-prediction">
      
      {/* AI Dự đoán */}
      <div className="prediction-card ai-predict-card col-span-2">
        <div className="ai-predict-header">
          <Bot size={20} className="text-blue-400" />
          <h3 className="ai-predict-title">HomeMatch AI dự đoán tương lai</h3>
        </div>
        
        <p className="ai-predict-subtitle">
          Khu vực Thủ Đức có tiềm năng tăng trưởng <span className="text-green-400 font-bold">+18%</span> trong 3 năm tới
        </p>
        
        <div className="ai-predict-content">
          <div className="ai-predict-chart">
            <div className="ai-chart-growth-badge">
              <span className="growth-val">+18%</span>
              <span className="growth-lbl">trong 3 năm</span>
            </div>
            {/* CSS Mock Chart for Prediction */}
            <div className="ai-mock-chart-y">
              <span>5.0</span>
              <span>4.6</span>
              <span>4.2</span>
              <span>3.8</span>
              <span>3.4</span>
            </div>
            <div className="ai-mock-chart-area">
              <svg viewBox="0 0 300 120" className="chart-svg">
                <path d="M0,100 L50,90 L100,75 L150,85 L200,60 L250,40 L300,10" fill="none" stroke="#22D3EE" strokeWidth="3" />
                <path d="M0,100 L50,90 L100,75 L150,85 L200,60 L250,40 L300,10 L300,120 L0,120 Z" fill="url(#aiGradient)" />
                <defs>
                  <linearGradient id="aiGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="rgba(34, 211, 238, 0.3)" />
                    <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
                  </linearGradient>
                </defs>
                <circle cx="0" cy="100" r="4" fill="#22D3EE" />
                <circle cx="50" cy="90" r="4" fill="#22D3EE" />
                <circle cx="100" cy="75" r="4" fill="#22D3EE" />
                <circle cx="150" cy="85" r="4" fill="#22D3EE" />
                <circle cx="200" cy="60" r="4" fill="#22D3EE" />
                <circle cx="250" cy="40" r="4" fill="#22D3EE" />
                <circle cx="300" cy="10" r="4" fill="#22D3EE" />
              </svg>
              <div className="ai-mock-chart-x">
                <span>Nay</span>
                <span>6th</span>
                <span>1n</span>
                <span>2n</span>
                <span>3n</span>
              </div>
            </div>
          </div>
          
          <div className="ai-predict-factors">
            <h4 className="factors-title">Các yếu tố ảnh hưởng</h4>
            <div className="factors-list">
              <div className="factor-item">
                <div className="factor-icon"><Bus size={14} /></div>
                <span>Hạ tầng giao thông (Metro số 1, Vành đai 3)</span>
              </div>
              <div className="factor-item">
                <div className="factor-icon"><Cpu size={14} /></div>
                <span>Phát triển khu công nghệ cao</span>
              </div>
              <div className="factor-item">
                <div className="factor-icon"><Landmark size={14} /></div>
                <span>Dòng vốn đầu tư lớn</span>
              </div>
              <div className="factor-item">
                <div className="factor-icon"><HomeIcon size={14} /></div>
                <span>Nhu cầu nhà ở tăng cao</span>
              </div>
            </div>
            <button className="ai-detail-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Xem phân tích chi tiết <ChevronRight size={14} /></button>
          </div>
        </div>
      </div>

      {/* Ý kiến chuyên gia */}
      <div className="prediction-card expert-card col-span-1">
        <h3 className="card-title">Ý kiến chuyên gia</h3>
        
        <div className="expert-header">
          <img src="/images/kien-truc-su/avatar-2.png" alt="TS. Nguyễn Minh Tuấn" className="expert-avatar" />
          <div className="expert-info">
            <h4 className="expert-name">TS. Nguyễn Minh Tuấn</h4>
            <p className="expert-role">Chuyên gia bất động sản</p>
          </div>
        </div>
        
        <div className="expert-quote-wrap">
          <p className="expert-quote">
            "Thủ Đức đang là khu vực có tốc độ phát triển nhanh nhất tại TP.HCM. Với hạ tầng đồng bộ và sự xuất hiện của nhiều dự án lớn, đây là điểm đến hấp dẫn cho cả nhà đầu tư và người mua ở thực."
          </p>
        </div>
        
        <span className="expert-date">15/04/2026</span>
      </div>

    </div>
  );
};

export default AreaPrediction;
