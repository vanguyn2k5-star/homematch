import React from 'react';
import { ShieldCheck, TrendingUp, AlertTriangle } from 'lucide-react';
import './TotalCostWidget.css';

const formatCurrency = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + ' đ';
};

const TotalCostWidget = ({ result }) => {
  if (!result || !result.breakdown) return null;

  const totalCost = result.totalCost;
  const costPerSqm = totalCost / (result.totalFloorArea || 1);
  const totalBillion = (totalCost / 1000000000).toFixed(3);

  const tho = result.breakdown.find(i => i.id === 1)?.total || 0;
  const hoanthien = result.breakdown.find(i => i.id === 2)?.total || 0;
  const thietbi = result.breakdown.find(i => i.id === 3)?.total || 0;
  const khac = result.breakdown.find(i => i.id === 4)?.total || 0;

  const pctTho = (tho / totalCost) * 100;
  const pctHoanthien = (hoanthien / totalCost) * 100;
  const pctThietbi = (thietbi / totalCost) * 100;
  const pctKhac = (khac / totalCost) * 100;

  // Donut logic
  const thoDash = `${pctTho} ${100 - pctTho}`;
  const thoOffset = 25;
  const htDash = `${pctHoanthien} ${100 - pctHoanthien}`;
  const htOffset = 25 - pctTho;
  const tbDash = `${pctThietbi} ${100 - pctThietbi}`;
  const tbOffset = htOffset - pctHoanthien;
  const khacDash = `${pctKhac} ${100 - pctKhac}`;
  const khacOffset = tbOffset - pctThietbi;

  return (
    <div className="ce-block" style={{ padding: '32px' }}>
      <h3 className="ce-block-title">Tổng chi phí dự toán</h3>
      
      <div className="tcw-content">
        <div className="tcw-left">
          <div className="tcw-price-main">{formatCurrency(totalCost)}</div>
          <div className="tcw-price-sub">(~ {formatCurrency(Math.round(costPerSqm))}/m² sàn)</div>
          
          <div className="tcw-ref-box">
            <div className="tcw-ref-label">Đơn giá xây dựng tham khảo</div>
            <div className="tcw-ref-val">7.800.000 - 8.500.000 đ/m²</div>
            <div className="tcw-ref-note">(Tùy theo vật liệu hoàn thiện)</div>
          </div>
        </div>

        <div className="tcw-chart-area">
          <div className="tcw-donut-container">
            {/* SVG Donut Chart */}
            <svg viewBox="-4 -4 44 44" className="tcw-donut">
              <circle className="tcw-donut-ring" cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#F1F5F9" strokeWidth="6"></circle>
              
              <circle className="tcw-donut-segment" cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#007BFF" strokeWidth="6" strokeDasharray={thoDash} strokeDashoffset={thoOffset}></circle>
              <circle className="tcw-donut-segment" cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#00C875" strokeWidth="6" strokeDasharray={htDash} strokeDashoffset={htOffset}></circle>
              <circle className="tcw-donut-segment" cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#FF3333" strokeWidth="6" strokeDasharray={tbDash} strokeDashoffset={tbOffset}></circle>
              <circle className="tcw-donut-segment" cx="18" cy="18" r="15.91549430918954" fill="transparent" stroke="#FF9900" strokeWidth="6" strokeDasharray={khacDash} strokeDashoffset={khacOffset}></circle>
            </svg>
            <div className="tcw-donut-text">
              <span>Tổng chi phí</span>
              <strong>{totalBillion}</strong>
              <small>tỷ đồng</small>
            </div>
          </div>

          <div className="tcw-legend">
            <div className="tcw-legend-item">
              <div className="tcw-li-left">
                <span className="tcw-li-dot" style={{ background: '#007BFF' }}></span> Phần thô
              </div>
              <div className="tcw-li-val">{formatCurrency(tho)}</div>
              <div className="tcw-li-pct">{pctTho.toFixed(1)}%</div>
            </div>
            <div className="tcw-legend-item">
              <div className="tcw-li-left">
                <span className="tcw-li-dot" style={{ background: '#00C875' }}></span> Hoàn thiện
              </div>
              <div className="tcw-li-val">{formatCurrency(hoanthien)}</div>
              <div className="tcw-li-pct">{pctHoanthien.toFixed(1)}%</div>
            </div>
            <div className="tcw-legend-item">
              <div className="tcw-li-left">
                <span className="tcw-li-dot" style={{ background: '#FF3333' }}></span> Thiết bị
              </div>
              <div className="tcw-li-val">{formatCurrency(thietbi)}</div>
              <div className="tcw-li-pct">{pctThietbi.toFixed(1)}%</div>
            </div>
            <div className="tcw-legend-item">
              <div className="tcw-li-left">
                <span className="tcw-li-dot" style={{ background: '#FF9900' }}></span> Chi phí khác
              </div>
              <div className="tcw-li-val">{formatCurrency(khac)}</div>
              <div className="tcw-li-pct">{pctKhac.toFixed(1)}%</div>
            </div>
            
            <div className="tcw-legend-note">
              Đơn giá tham khảo tại thời điểm: 05/2025
            </div>
          </div>
        </div>
      </div>

      <div className="tcw-badges">
        <div className="tcw-badge green">
          <ShieldCheck size={14} /> Dự toán chi tiết, minh bạch
        </div>
        <div className="tcw-badge green">
          <TrendingUp size={14} /> Cập nhật giá vật liệu mới nhất
        </div>
        <div className="tcw-badge green">
          <ShieldCheck size={14} /> Báo giá từ nhà thầu uy tín
        </div>
        <div className="tcw-badge orange">
          <AlertTriangle size={14} /> Cam kết không phát sinh
        </div>
      </div>
    </div>
  );
};

export default TotalCostWidget;
