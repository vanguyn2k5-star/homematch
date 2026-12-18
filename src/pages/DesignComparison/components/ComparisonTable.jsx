import React from 'react';
import { Heart, X, Crown, FileText, Star, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAppContext } from '../../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './ComparisonTable.css';

const getMockData = (d) => {
  const idNum = typeof d.id === 'number' ? d.id : parseInt(String(d.id).replace(/\D/g, '') || '1', 10);
  const isBest = idNum === 1;
  const isGood = idNum === 2;
  
  return {
    match: isBest ? 97 : (isGood ? 93 : 89),
    func: {
      stars: isBest ? 5 : (isGood ? 4.5 : 4),
      label: isBest ? 'Rất tốt' : (isGood ? 'Tốt' : 'Khá'),
      desc: isBest ? '3 PN, 1 phòng thờ, 1 gara, sân thượng, sân phơi' : (isGood ? '3 PN, 1 phòng thờ, 1 gara, sân thượng' : '3 PN, 1 phòng thờ, 1 gara')
    },
    aes: {
      stars: isBest ? 5 : (isGood ? 4.5 : 4),
      label: isBest ? 'Rất đẹp' : 'Đẹp',
      desc: isBest ? 'Thiết kế hiện đại, sang trọng, hài hòa với cảnh quan' : (isGood ? 'Hiện đại, tinh tế, tối ưu không gian' : 'Hiện đại, trẻ trung, mới lạ ấn tượng')
    },
    cost: {
      val: d.estimatedCost ? `${(d.estimatedCost.min / 1000000000).toFixed(2)} - ${(d.estimatedCost.max / 1000000000).toFixed(2)} tỷ` : (isBest ? '2.85 - 3.1 tỷ' : (isGood ? '2.65 - 2.9 tỷ' : '2.45 - 2.7 tỷ')),
      status: isBest ? 'Phù hợp ngân sách' : (isGood ? 'Phù hợp ngân sách' : 'Thấp hơn dự kiến'),
      color: isBest ? '#10B981' : (isGood ? '#10B981' : '#F59E0B')
    },
    mat: {
      stars: isBest ? 5 : (isGood ? 4 : 4),
      label: isBest ? 'Cao cấp' : (isGood ? 'Tốt' : 'Khá'),
      desc: isBest ? 'Vật liệu cao cấp, bền đẹp, bảo hành dài hạn' : (isGood ? 'Vật liệu chất lượng tốt, độ bền cao' : 'Vật liệu nhà sẵn tốt, độ bền ổn định')
    },
    feng: {
      icon: isBest ? CheckCircle2 : (isGood ? CheckCircle2 : AlertCircle),
      label: isBest ? 'Rất tốt' : (isGood ? 'Tốt' : 'Trung bình'),
      color: isBest ? '#10B981' : (isGood ? '#10B981' : '#F59E0B'),
      desc: isBest ? 'Hướng tốt, bố trí hợp phong thủy, tài lộc dồi dào' : (isGood ? 'Hướng tốt, bố trí hợp phong thủy, gia đạo bình an' : 'Hướng khá, cần điều chỉnh một số chi tiết nhỏ')
    },
    time: {
      val: isBest ? '4 - 5 tháng' : (isGood ? '4 - 5 tháng' : '5 - 6 tháng'),
      desc: isBest ? 'Nhanh' : (isGood ? 'Nhanh' : 'Trung bình')
    }
  };
};

const renderStars = (rating) => {
  const stars = [];
  const full = Math.floor(rating);
  const half = rating % 1 !== 0;
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      stars.push(<Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />);
    } else if (i === full && half) {
      stars.push(<Star key={i} size={14} fill="#F59E0B" color="#F59E0B" style={{ clipPath: 'inset(0 50% 0 0)' }} />);
    } else {
      stars.push(<Star key={i} size={14} fill="none" color="#D1D5DB" />);
    }
  }
  return <div className="ct-stars">{stars}</div>;
};

const ComparisonTable = ({ designs = [], showDifferencesOnly = false, activeCriteria = [] }) => {
  const { removeFromCompare, toggleFavorite, isFavorite } = useAppContext();
  const navigate = useNavigate();

  if (designs.length === 0) return null;

  const colCount = designs.length;
  const gridCols = `160px repeat(${colCount}, 1fr)`;

  // Helper to check if a specific row has differences among all designs
  const hasDifferences = (key, nestedKey) => {
    if (designs.length <= 1) return true; // Show if only 1
    const firstVal = getMockData(designs[0])[key][nestedKey];
    return !designs.every(d => getMockData(d)[key][nestedKey] === firstVal);
  };

  // Condition to show a row: It must be in activeCriteria AND (if showDifferencesOnly is true, it must have differences)
  const shouldShow = (criteriaId, diffCheckFn) => {
    if (!activeCriteria.includes(criteriaId)) return false;
    if (showDifferencesOnly && !diffCheckFn()) return false;
    return true;
  };

  return (
    <div className="ct-wrapper">
      {/* ===== SECTION 1: PRODUCT CARDS ===== */}
      <div className="ct-cards-section" style={{ display: 'grid', gridTemplateColumns: `160px repeat(${colCount}, 1fr)`, gap: 0 }}>
        {/* Empty label column */}
        <div className="ct-label-spacer"></div>
        {/* Product cards */}
        {designs.map((d, index) => {
          const mock = getMockData(d);
          const isTop = index === 0;
          return (
            <div key={d.id} className="ct-product-card">
              <div className="ct-card-inner">
                {/* Remove btn */}
                <button 
                  className="ct-btn-remove" 
                  onClick={() => removeFromCompare(d.id)}
                  title="Xóa khỏi so sánh"
                >
                  <X size={14} />
                </button>
                {/* Top bar: match + heart */}
                <div className="ct-card-topbar">
                  <div className={`ct-match-badge ${isTop ? 'best' : ''}`}>
                    {mock.match}% phù hợp
                    {isTop && <Crown size={12} fill="#F59E0B" color="#F59E0B" style={{ marginLeft: '4px' }} />}
                  </div>
                  <button className="ct-btn-heart" onClick={() => toggleFavorite(d)}>
                    <Heart size={16} fill={isFavorite(d.id) ? '#EF4444' : 'none'} color={isFavorite(d.id) ? '#EF4444' : '#94A3B8'} />
                  </button>
                </div>
                {/* Image */}
                <div className="ct-card-img" onClick={() => navigate(`/thiet-ke/${d.id}`)}>
                  <img src={d.img || d.image} alt={d.title || d.name} />
                </div>
                {/* Info */}
                <div className="ct-card-body">
                  <h4 className="ct-card-title" onClick={() => navigate(`/thiet-ke/${d.id}`)}>
                    {d.title || d.name}
                  </h4>
                  <p className="ct-card-specs">
                    {d.specs || `${d.area || '5x20m'} • ${d.floors || 3} tầng • ${d.style || 'Modern'}`}
                  </p>
                  <div className="ct-card-price">{mock.cost.val}</div>
                  <p className="ct-card-price-note">Chi phí dự kiến</p>
                  <div className="ct-card-actions">
                    <button className="ct-btn-outline" onClick={() => navigate(`/thiet-ke/${d.id}`)}>
                      <FileText size={14} /> Xem chi tiết
                    </button>
                    <button className="ct-btn-primary" onClick={() => navigate(`/thiet-ke/${d.id}`)}>
                      Chọn phương án
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ===== SECTION 2: DATA TABLE ===== */}
      <div className="ct-data-table" style={{ display: 'grid', gridTemplateColumns: gridCols }}>
        
      {/* Row: Công năng sử dụng */}
        {shouldShow('cong-nang', () => hasDifferences('func', 'stars') || hasDifferences('func', 'desc')) && (
          <>
            <div className="ct-label-cell">
              <h5>Công năng<br/>sử dụng</h5>
              <p>Số phòng, tiện ích, bố trí</p>
            </div>
            {designs.map(d => {
              const mock = getMockData(d);
              return (
                <div key={d.id} className="ct-data-cell">
                  {renderStars(mock.func.stars)}
                  <strong>{mock.func.label}</strong>
                  <p>{mock.func.desc}</p>
                </div>
              );
            })}
          </>
        )}

        {/* Row: Thiết kế & thẩm mỹ */}
        {shouldShow('thiet-ke', () => hasDifferences('aes', 'stars') || hasDifferences('aes', 'desc')) && (
          <>
            <div className="ct-label-cell">
              <h5>Thiết kế<br/>& thẩm mỹ</h5>
              <p>Phong cách, ngoại thất, nội thất</p>
            </div>
            {designs.map(d => {
              const mock = getMockData(d);
              return (
                <div key={d.id} className="ct-data-cell">
                  {renderStars(mock.aes.stars)}
                  <strong>{mock.aes.label}</strong>
                  <p>{mock.aes.desc}</p>
                </div>
              );
            })}
          </>
        )}

        {/* Row: Chi phí dự kiến */}
        {shouldShow('chi-phi', () => hasDifferences('cost', 'val')) && (
          <>
            <div className="ct-label-cell">
              <h5>Chi phí dự kiến</h5>
              <p>Tổng chi phí xây dựng</p>
            </div>
            {designs.map(d => {
              const mock = getMockData(d);
              return (
                <div key={d.id} className="ct-data-cell">
                  <div className="ct-price-big">{mock.cost.val}</div>
                  <p style={{ color: mock.cost.color, fontWeight: 500 }}>{mock.cost.status}</p>
                </div>
              );
            })}
          </>
        )}

        {/* Row: Vật liệu & chất lượng */}
        {shouldShow('vat-lieu', () => hasDifferences('mat', 'stars') || hasDifferences('mat', 'desc')) && (
          <>
            <div className="ct-label-cell">
              <h5>Vật liệu &<br/>chất lượng</h5>
              <p>Loại vật liệu, độ bền</p>
            </div>
            {designs.map(d => {
              const mock = getMockData(d);
              return (
                <div key={d.id} className="ct-data-cell">
                  {renderStars(mock.mat.stars)}
                  <strong>{mock.mat.label}</strong>
                  <p>{mock.mat.desc}</p>
                </div>
              );
            })}
          </>
        )}

        {/* Row: Phong thủy */}
        {shouldShow('phong-thuy', () => hasDifferences('feng', 'desc')) && (
          <>
            <div className="ct-label-cell">
              <h5>Phong thủy</h5>
              <p>Hướng nhà, bố trí phong thủy</p>
            </div>
            {designs.map(d => {
              const mock = getMockData(d);
              const FIcon = mock.feng.icon;
              return (
                <div key={d.id} className="ct-data-cell">
                  <div className="ct-status-tag" style={{ color: mock.feng.color }}>
                    <FIcon size={16} /> {mock.feng.label}
                  </div>
                  <p>{mock.feng.desc}</p>
                </div>
              );
            })}
          </>
        )}

        {/* Row: Tiến độ thi công */}
        {shouldShow('tien-do', () => hasDifferences('time', 'val')) && (
          <>
            <div className="ct-label-cell">
              <h5>Tiến độ thi công</h5>
              <p>Thời gian hoàn thành dự kiến</p>
            </div>
            {designs.map(d => {
              const mock = getMockData(d);
              return (
                <div key={d.id} className="ct-data-cell">
                  <div className="ct-price-big" style={{ color: '#059669' }}>{mock.time.val}</div>
                  <p>{mock.time.desc}</p>
                </div>
              );
            })}
          </>
        )}

      </div>
    </div>
  );
};

export default ComparisonTable;
