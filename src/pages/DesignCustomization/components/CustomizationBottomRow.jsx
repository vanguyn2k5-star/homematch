import React from 'react';
import { Edit } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import './CustomizationBottomRow.css';

const CustomizationBottomRow = () => {
  const { config, updateConfig, priceBreakdown, formatPrice } = useCustomization();

  return (
    <div className="dc-bottom-row">
      {/* Gợi ý vật liệu & màu sắc */}
      <div className="dc-card dc-material-card">
        <div className="dc-card-header">
          <h4 className="dc-card-title">Gợi ý vật liệu & màu sắc</h4>
        </div>
        <div className="mat-section">
          <h5 className="mat-label">Màu chủ đạo</h5>
          <div className="mat-circles">
            {['#FFFFFF', '#DECDBA', '#EAE5E0', '#777D84', '#E2E6E8'].map((color) => (
              <div 
                key={color}
                className={`mc-circle ${config.primaryColor === color ? 'active' : ''}`} 
                style={{background: color, borderColor: config.primaryColor === color ? '#A5B4FC' : 'transparent'}}
                onClick={() => updateConfig('primaryColor', color)}
              ></div>
            ))}
          </div>
        </div>
        <div className="mat-row-2">
          <div className="mat-section">
            <h5 className="mat-label">Vật liệu mặt tiền</h5>
            <div className="mat-circles">
              <div className={`mc-circle ${config.facadeMaterial === 'default' ? 'active' : ''}`} onClick={() => updateConfig('facadeMaterial', 'default')} style={{background: '#EDEEF0', borderColor: config.facadeMaterial === 'default' ? '#A5B4FC' : 'transparent'}}></div>
              <div className={`mc-circle ${config.facadeMaterial === 'metal' ? 'active' : ''}`} onClick={() => updateConfig('facadeMaterial', 'metal')} style={{background: 'repeating-linear-gradient(90deg, #5E6770, #5E6770 1px, #555E67 1px, #555E67 3px)', borderColor: config.facadeMaterial === 'metal' ? '#A5B4FC' : 'transparent'}}></div>
              <div className={`mc-circle ${config.facadeMaterial === 'wood' ? 'active' : ''}`} onClick={() => updateConfig('facadeMaterial', 'wood')} style={{background: 'repeating-linear-gradient(0deg, #442F21, #442F21 2px, #362214 2px, #362214 5px, #4F3727 5px, #4F3727 7px)', borderColor: config.facadeMaterial === 'wood' ? '#A5B4FC' : 'transparent'}}></div>
              <div className={`mc-circle ${config.facadeMaterial === 'premium' ? 'active' : ''}`} onClick={() => updateConfig('facadeMaterial', 'premium')} style={{background: '#33353C', borderColor: config.facadeMaterial === 'premium' ? '#A5B4FC' : 'transparent'}}></div>
              <div className={`mc-circle ${config.facadeMaterial === 'stone' ? 'active' : ''}`} onClick={() => updateConfig('facadeMaterial', 'stone')} style={{background: 'repeating-linear-gradient(90deg, #8B7A70, #8B7A70 2px, #7F6F65 2px, #7F6F65 4px)', borderColor: config.facadeMaterial === 'stone' ? '#A5B4FC' : 'transparent'}}></div>
            </div>
          </div>
          <div className="mat-section">
            <h5 className="mat-label">Vật liệu nội thất</h5>
            <div className="mat-circles">
              <div className={`mc-circle ${config.interiorMaterial === 'default' ? 'active' : ''}`} onClick={() => updateConfig('interiorMaterial', 'default')} style={{background: 'linear-gradient(90deg, transparent 48%, #5A3A24 48%, #5A3A24 52%, transparent 52%), repeating-linear-gradient(90deg, #A87A5B, #A87A5B 2px, #9E7051 2px, #9E7051 5px)', borderColor: config.interiorMaterial === 'default' ? '#A5B4FC' : 'transparent'}}></div>
              <div className={`mc-circle ${config.interiorMaterial === 'light-wood' ? 'active' : ''}`} onClick={() => updateConfig('interiorMaterial', 'light-wood')} style={{background: 'linear-gradient(90deg, transparent 48%, #8E705A 48%, #8E705A 52%, transparent 52%), repeating-linear-gradient(90deg, #D4B49F, #D4B49F 2px, #CAB09A 2px, #CAB09A 5px)', borderColor: config.interiorMaterial === 'light-wood' ? '#A5B4FC' : 'transparent'}}></div>
              <div className={`mc-circle ${config.interiorMaterial === 'premium' ? 'active' : ''}`} onClick={() => updateConfig('interiorMaterial', 'premium')} style={{background: 'repeating-linear-gradient(0deg, #8F5B36, #8F5B36 3px, #7D4C2A 3px, #7D4C2A 6px, #96613A 6px, #96613A 8px)', borderColor: config.interiorMaterial === 'premium' ? '#A5B4FC' : 'transparent'}}></div>
              <div className={`mc-circle ${config.interiorMaterial === 'dark-wood' ? 'active' : ''}`} onClick={() => updateConfig('interiorMaterial', 'dark-wood')} style={{background: 'linear-gradient(90deg, transparent 48%, #361F12 48%, #361F12 52%, transparent 52%), repeating-linear-gradient(90deg, #5E3D27, #5E3D27 2px, #523420 2px, #523420 4px)', borderColor: config.interiorMaterial === 'dark-wood' ? '#A5B4FC' : 'transparent'}}></div>
              <div className={`mc-circle ${config.interiorMaterial === 'stone' ? 'active' : ''}`} onClick={() => updateConfig('interiorMaterial', 'stone')} style={{background: 'linear-gradient(90deg, transparent 48%, #665C56 48%, #665C56 52%, transparent 52%), repeating-linear-gradient(90deg, #A19288, #A19288 2px, #96877E 2px, #96877E 5px)', borderColor: config.interiorMaterial === 'stone' ? '#A5B4FC' : 'transparent'}}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Nội thất nổi bật */}
      <div className="dc-card dc-interior-card">
        <div className="dc-card-header">
          <h4 className="dc-card-title">Nội thất nổi bật</h4>
        </div>
        <div className="dc-interior-imgs">
          <img src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=300&q=80" alt="Nội thất 1" />
          <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=300&q=80" alt="Nội thất 2" />
          <img src="https://images.unsplash.com/photo-1505693314120-0d443867891c?w=300&q=80" alt="Nội thất 3" />
        </div>
      </div>

      {/* Ước tính chi phí */}
      <div className="dc-card dc-cost-card">
        <div className="dc-card-header">
          <h4 className="dc-card-title">Ước tính chi phí</h4>
          <button className="dc-link-btn" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Chi tiết</button>
        </div>
        <p className="cost-sub-label">Tổng chi phí dự kiến</p>
        <p className="cost-big-number">{formatPrice(priceBreakdown.total)}</p>
        <div className="cost-split">
          <div className="cost-split-item">
            <span className="cost-split-label">Chi phí xây dựng</span>
            <span className="cost-split-val">{formatPrice(priceBreakdown.construction)}</span>
          </div>
          <div className="cost-split-item">
            <span className="cost-split-label">Chi phí nội thất</span>
            <span className="cost-split-val">{formatPrice(priceBreakdown.interior)}</span>
          </div>
        </div>
        <p className="cost-footnote">* Chi phí chỉ mang tính tham khảo, tự động cập nhật theo cấu hình lựa chọn.</p>
      </div>
    </div>
  );
};

export default CustomizationBottomRow;
