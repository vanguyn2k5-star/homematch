import React from 'react';
import { Edit, Lightbulb, LayoutGrid, Layers, PaintBucket, Wallet, ShieldCheck, Compass, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFindMyHome } from '../../../context/FindMyHomeContext';
import './ComparisonSidebar.css';

const ComparisonSidebar = ({ showDifferencesOnly, setShowDifferencesOnly, activeCriteria, setActiveCriteria }) => {
  const { profile } = useFindMyHome();

  const criteria = [
    { id: 'tong-quan', label: 'Tổng quan', icon: LayoutGrid, defaultChecked: true }, // Not actually in table rows currently, but let's keep it
    { id: 'cong-nang', label: 'Công năng & tiện ích', icon: Layers, defaultChecked: true },
    { id: 'thiet-ke', label: 'Thiết kế & thẩm mỹ', icon: PaintBucket, defaultChecked: true },
    { id: 'chi-phi', label: 'Chi phí & ngân sách', icon: Wallet, defaultChecked: true },
    { id: 'vat-lieu', label: 'Vật liệu & chất lượng', icon: ShieldCheck, defaultChecked: false },
    { id: 'phong-thuy', label: 'Phong thủy', icon: Compass, defaultChecked: false },
    { id: 'tien-do', label: 'Tiến độ thi công', icon: Clock, defaultChecked: false },
  ];

  const toggleCriteria = (id) => {
    if (activeCriteria.includes(id)) {
      setActiveCriteria(activeCriteria.filter(c => c !== id));
    } else {
      setActiveCriteria([...activeCriteria, id]);
    }
  };

  const getPriorityLabels = () => {
    const priorityMap = {
      'gara': 'Có gara ô tô',
      'cayxanh': 'Nhiều cây xanh',
      'sanvuon': 'Sân vườn',
      'anhsang': 'Thiết kế tối ưu ánh sáng',
      'chiphi': 'Tiết kiệm chi phí',
      'khonggian': 'Không gian mở',
      'vatlieu': 'Vật liệu bền vững',
    };
    if (!profile.priorities || profile.priorities.length === 0) return 'Không có';
    return profile.priorities.map(p => priorityMap[p]).join(', ');
  };

  return (
    <div className="dc-sidebar">
      <div className="dc-card sidebar-section">
        <div className="section-header">
          <h3>Nhu cầu của bạn</h3>
          <Link to="/find-my-home" className="edit-link"><Edit size={12} /> Chỉnh sửa</Link>
        </div>
        
        <div className="req-list">
          <div className="req-item">
            <span className="req-label">Khu vực</span>
            <span className="req-value">{profile.location === 'HCM' ? 'TP.HCM' : 'Hà Nội'}</span>
          </div>
          <div className="req-item">
            <span className="req-label">Ngân sách dự kiến</span>
            <span className="req-value">
              {profile.budgetRange === '2-3' ? '2 - 3 tỷ' : 
               profile.budgetRange === '3-5' ? '3 - 5 tỷ' : 
               profile.budgetRange === '5-10' ? '5 - 10 tỷ' : 'Trên 10 tỷ'}
            </span>
          </div>
          <div className="req-item">
            <span className="req-label">Số tầng</span>
            <span className="req-value">{profile.floors} tầng</span>
          </div>
          <div className="req-item">
            <span className="req-label">Số phòng</span>
            <span className="req-value">{profile.beds} PN, {profile.baths} PT</span>
          </div>
          <div className="req-item">
            <span className="req-label">Phong cách</span>
            <span className="req-value" style={{ textTransform: 'capitalize' }}>{profile.selectedStyle}</span>
          </div>
          <div className="req-item">
            <span className="req-label">Ưu tiên</span>
            <span className="req-value text-right">{getPriorityLabels()}</span>
          </div>
        </div>
      </div>

      <div className="dc-card sidebar-section">
        <div className="section-header">
          <h3>Tiêu chí so sánh</h3>
        </div>
        <p className="filter-desc">Chọn tiêu chí bạn quan tâm</p>
        
        <div className="criteria-list">
          <label className="criteria-item" style={{ background: '#F1F5F9', padding: '8px', borderRadius: '6px', marginBottom: '8px' }}>
            <div className="ci-left">
              <span className="ci-label" style={{ fontWeight: 600, color: '#3B82F6' }}>Chỉ hiện điểm khác biệt</span>
            </div>
            <input 
              type="checkbox" 
              checked={showDifferencesOnly}
              onChange={(e) => setShowDifferencesOnly(e.target.checked)}
              className="custom-checkbox" 
            />
          </label>
          {criteria.map(c => {
            const Icon = c.icon;
            // tong-quan is not filterable in table, so let's ignore checking if it's in activeCriteria for now, or just leave it.
            return (
              <label key={c.id} className="criteria-item">
                <div className="ci-left">
                  <div className="ci-icon"><Icon size={14} /></div>
                  <span className="ci-label">{c.label}</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={activeCriteria.includes(c.id) || c.id === 'tong-quan'} 
                  onChange={() => toggleCriteria(c.id)}
                  disabled={c.id === 'tong-quan'} // Can't toggle tong quan
                  className="custom-checkbox" 
                />
              </label>
            );
          })}
        </div>
      </div>

      <div className="tip-card">
        <div className="tip-header">
          <div className="tip-icon"><Lightbulb size={16} color="#F59E0B" /></div>
          <h4>Mẹo nhỏ</h4>
        </div>
        <p>Hãy chọn các tiêu chí quan trọng nhất đối với bạn để so sánh chính xác hơn.</p>
      </div>
    </div>
  );
};

export default ComparisonSidebar;
