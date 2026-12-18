import React, { useState } from 'react';
import { ArrowUpRight, ChevronRight, Building, Map, Stethoscope, Train, ShoppingBag, TreePine, Factory } from 'lucide-react';
import './AreaMarket.css';

const AreaMarket = () => {
  const [activeTab, setActiveTab] = useState('gia-nha');
  const [activeTime, setActiveTime] = useState('3-nam');

  return (
    <div className="area-market">
      
      {/* 1. Biến động giá và xu hướng thị trường */}
      <div className="market-card col-span-2">
        <h3 className="card-title">Biến động giá và xu hướng thị trường</h3>
        
        <div className="market-tabs">
          <button 
            className={`market-tab-btn ${activeTab === 'gia-nha' ? 'active' : ''}`}
            onClick={() => setActiveTab('gia-nha')}
          >
            Giá nhà
          </button>
          <button 
            className={`market-tab-btn ${activeTab === 'gia-dat' ? 'active' : ''}`}
            onClick={() => setActiveTab('gia-dat')}
          >
            Giá đất
          </button>
        </div>

        <div className="market-content-grid">
          {/* Left: Chart */}
          <div className="market-chart-col">
            <div className="chart-header">
              <div className="chart-price-info">
                <span className="chart-price-label">Giá nhà trung bình</span>
                <span className="chart-price-val">4.2 tỷ/căn</span>
                <div className="chart-trend">
                  <ArrowUpRight size={14} />
                  <span>12%</span>
                  <span className="trend-text">so với năm trước</span>
                </div>
              </div>
              <div className="chart-time-tabs">
                <button className={`time-tab ${activeTime === '1-nam' ? 'active' : ''}`} onClick={() => setActiveTime('1-nam')}>1 năm</button>
                <button className={`time-tab ${activeTime === '3-nam' ? 'active' : ''}`} onClick={() => setActiveTime('3-nam')}>3 năm</button>
                <button className={`time-tab ${activeTime === '5-nam' ? 'active' : ''}`} onClick={() => setActiveTime('5-nam')}>5 năm</button>
              </div>
            </div>
            
            <div className="market-chart-mock">
              {/* Simple CSS Mock Chart */}
              <div className="mock-chart-y-axis">
                <span>6 tỷ</span>
                <span>5 tỷ</span>
                <span>4 tỷ</span>
                <span>3 tỷ</span>
                <span>2 tỷ</span>
              </div>
              <div className="mock-chart-area">
                <svg viewBox="0 0 400 150" className="chart-svg">
                  <path d="M0,130 L40,120 L80,125 L120,90 L160,85 L200,60 L240,75 L280,40 L320,30 L360,50 L400,20" fill="none" stroke="#3B82F6" strokeWidth="3" />
                  <path d="M0,130 L40,120 L80,125 L120,90 L160,85 L200,60 L240,75 L280,40 L320,30 L360,50 L400,20 L400,150 L0,150 Z" fill="url(#chartGradient)" />
                  <defs>
                    <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="rgba(59, 130, 246, 0.2)" />
                      <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
                    </linearGradient>
                  </defs>
                  
                  {/* Data Points */}
                  <circle cx="0" cy="130" r="4" fill="#3B82F6" />
                  <circle cx="40" cy="120" r="4" fill="#3B82F6" />
                  <circle cx="80" cy="125" r="4" fill="#3B82F6" />
                  <circle cx="120" cy="90" r="4" fill="#3B82F6" />
                  <circle cx="160" cy="85" r="4" fill="#3B82F6" />
                  <circle cx="200" cy="60" r="4" fill="#3B82F6" />
                  <circle cx="240" cy="75" r="4" fill="#3B82F6" />
                  <circle cx="280" cy="40" r="4" fill="#3B82F6" />
                  <circle cx="320" cy="30" r="4" fill="#3B82F6" />
                  <circle cx="360" cy="50" r="4" fill="#3B82F6" />
                  <circle cx="400" cy="20" r="4" fill="#3B82F6" />
                </svg>
                <div className="mock-chart-x-axis">
                  <span>2022</span>
                  <span>2023</span>
                  <span>2024</span>
                  <span>2025</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Comparison */}
          <div className="market-compare-col">
            <h4 className="compare-title"><ChevronRight size={16} /> So sánh giá trung bình</h4>
            <div className="compare-list">
              
              <div className="compare-item active">
                <div className="compare-item-icon"><Building size={16} /></div>
                <div className="compare-item-info">
                  <span className="compare-item-name">Thủ Đức</span>
                  <span className="compare-item-price">4.2 tỷ</span>
                </div>
                <div className="compare-item-trend text-green">
                  <ArrowUpRight size={14} /> 12%
                </div>
              </div>

              <div className="compare-item">
                <div className="compare-item-icon"><Building size={16} /></div>
                <div className="compare-item-info">
                  <span className="compare-item-name">Quận 2</span>
                  <span className="compare-item-price">5.8 tỷ</span>
                </div>
                <div className="compare-item-trend text-green">
                  <ArrowUpRight size={14} /> 10%
                </div>
              </div>

              <div className="compare-item">
                <div className="compare-item-icon"><Building size={16} /></div>
                <div className="compare-item-info">
                  <span className="compare-item-name">Quận 9</span>
                  <span className="compare-item-price">3.6 tỷ</span>
                </div>
                <div className="compare-item-trend text-green">
                  <ArrowUpRight size={14} /> 8%
                </div>
              </div>

              <div className="compare-item">
                <div className="compare-item-icon"><Building size={16} /></div>
                <div className="compare-item-info">
                  <span className="compare-item-name">Bình Thạnh</span>
                  <span className="compare-item-price">4.7 tỷ</span>
                </div>
                <div className="compare-item-trend text-green">
                  <ArrowUpRight size={14} /> 9%
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* 2. Bản đồ tiện ích */}
      <div className="market-card col-span-1">
        <div className="market-card-header">
          <h3 className="card-title">Bản đồ tiện ích</h3>
          <a href="#" onClick={(e) => e.preventDefault()} className="view-more-link">Xem bản đồ lớn <ChevronRight size={14} /></a>
        </div>
        
        <div className="amenity-map-wrap">
          <img src="/images/map-bg.png" alt="Map" className="amenity-map-img" />
          
          <div className="map-legend">
            <div className="legend-item">
              <div className="legend-icon bg-blue"><Building size={12} /></div>
              <span>Trường học</span>
            </div>
            <div className="legend-item">
              <div className="legend-icon bg-red"><Stethoscope size={12} /></div>
              <span>Bệnh viện</span>
            </div>
            <div className="legend-item">
              <div className="legend-icon bg-indigo"><Train size={12} /></div>
              <span>Metro</span>
            </div>
            <div className="legend-item">
              <div className="legend-icon bg-orange"><ShoppingBag size={12} /></div>
              <span>TTTM</span>
            </div>
            <div className="legend-item">
              <div className="legend-icon bg-green"><TreePine size={12} /></div>
              <span>Công viên</span>
            </div>
            <div className="legend-item">
              <div className="legend-icon bg-purple"><Factory size={12} /></div>
              <span>Khu công nghiệp</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AreaMarket;
