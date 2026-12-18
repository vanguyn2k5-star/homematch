import React from 'react';
import { ArrowRight, Check, TrendingUp, Leaf, Car, ShoppingBag, Banknote } from 'lucide-react';
import './AreaOverview.css';

const AreaOverview = () => {
  return (
    <div className="area-overview">
      
      {/* 1. Tổng quan khu vực */}
      <div className="overview-card col-span-2">
        <h3 className="card-title">Tổng quan khu vực</h3>
        <p className="overview-desc">
          Thủ Đức là khu vực phát triển năng động của TP.HCM, với hạ tầng đồng bộ, nhiều trường đại học, khu công nghệ cao và kết nối giao thông thuận tiện. Đây là khu vực có tiềm năng tăng trưởng mạnh về bất động sản trong những năm tới.
        </p>
        <a href="#" onClick={(e) => e.preventDefault()} className="overview-link">Xem thêm <ArrowRight size={14} /></a>
        <div className="overview-img-grid">
          <img src="/images/trang-chu/modern-house.png" alt="Thủ Đức 1" className="overview-img" />
          <img src="/images/mua-nha/nha-pho-1.jpg" alt="Thủ Đức 2" className="overview-img" />
          <img src="/images/mua-nha/nha-pho-2.jpg" alt="Thủ Đức 3" className="overview-img" />
        </div>
      </div>

      {/* 2. Điểm đánh giá chi tiết */}
      <div className="overview-card col-span-2">
        <h3 className="card-title">Điểm đánh giá chi tiết</h3>
        <div className="score-bars">
          
          <div className="score-bar-item">
            <div className="score-icon-wrap bg-green-light text-green">
              <TrendingUp size={16} />
            </div>
            <div className="score-bar-content">
              <div className="score-bar-header">
                <span className="score-name">Tiềm năng đầu tư</span>
                <span className="score-val text-green">92/100</span>
              </div>
              <div className="score-bar-track">
                <div className="score-bar-fill bg-green" style={{ width: '92%' }}></div>
              </div>
            </div>
          </div>

          <div className="score-bar-item">
            <div className="score-icon-wrap bg-blue-light text-blue">
              <Leaf size={16} />
            </div>
            <div className="score-bar-content">
              <div className="score-bar-header">
                <span className="score-name">Môi trường sống</span>
                <span className="score-val text-blue">88/100</span>
              </div>
              <div className="score-bar-track">
                <div className="score-bar-fill bg-blue" style={{ width: '88%' }}></div>
              </div>
            </div>
          </div>

          <div className="score-bar-item">
            <div className="score-icon-wrap bg-indigo-light text-indigo">
              <Car size={16} />
            </div>
            <div className="score-bar-content">
              <div className="score-bar-header">
                <span className="score-name">Giao thông</span>
                <span className="score-val text-indigo">85/100</span>
              </div>
              <div className="score-bar-track">
                <div className="score-bar-fill bg-indigo" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>

          <div className="score-bar-item">
            <div className="score-icon-wrap bg-purple-light text-purple">
              <ShoppingBag size={16} />
            </div>
            <div className="score-bar-content">
              <div className="score-bar-header">
                <span className="score-name">Tiện ích</span>
                <span className="score-val text-purple">90/100</span>
              </div>
              <div className="score-bar-track">
                <div className="score-bar-fill bg-purple" style={{ width: '90%' }}></div>
              </div>
            </div>
          </div>

          <div className="score-bar-item">
            <div className="score-icon-wrap bg-yellow-light text-yellow">
              <Banknote size={16} />
            </div>
            <div className="score-bar-content">
              <div className="score-bar-header">
                <span className="score-name">Thanh khoản</span>
                <span className="score-val text-yellow">82/100</span>
              </div>
              <div className="score-bar-track">
                <div className="score-bar-fill bg-yellow" style={{ width: '82%' }}></div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 3. Tóm tắt ưu điểm */}
      <div className="overview-card col-span-1">
        <h3 className="card-title">Tóm tắt ưu điểm</h3>
        <ul className="pros-list">
          <li className="pro-item">
            <div className="pro-check"><Check size={14} /></div>
            <span>Gần trung tâm, kết nối thuận tiện</span>
          </li>
          <li className="pro-item">
            <div className="pro-check"><Check size={14} /></div>
            <span>Nhiều trường ĐH, khu công nghệ cao</span>
          </li>
          <li className="pro-item">
            <div className="pro-check"><Check size={14} /></div>
            <span>Hạ tầng phát triển mạnh</span>
          </li>
          <li className="pro-item">
            <div className="pro-check"><Check size={14} /></div>
            <span>Môi trường sống trong lành</span>
          </li>
          <li className="pro-item">
            <div className="pro-check"><Check size={14} /></div>
            <span>Tiềm năng tăng giá cao</span>
          </li>
        </ul>
      </div>

    </div>
  );
};

export default AreaOverview;
