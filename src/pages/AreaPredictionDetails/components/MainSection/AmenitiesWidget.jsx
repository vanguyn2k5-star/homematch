import React, { useState } from 'react';
import { GraduationCap, Activity, ShoppingBag, TreePine, ShoppingCart, Utensils, Dumbbell } from 'lucide-react';
import { useAreaPrediction } from '../../AreaPredictionDetails';
import './AmenitiesWidget.css';

const AmenitiesWidget = () => {
  const prediction = useAreaPrediction();
  const [filter, setFilter] = useState('3km');
  
  if (!prediction) return null;
  const amenities = prediction.amenities || [];

  const parseDist = (distStr) => {
    if (!distStr) return 999;
    const s = distStr.toLowerCase();
    const val = parseFloat(s);
    if (s.includes('km')) return val;
    if (s.includes('m')) return val / 1000;
    return 999;
  };

  const currentRadius = filter === '1km' ? 1 : filter === '3km' ? 3 : 5;
  const inRadius = (a) => parseDist(a.distance) <= currentRadius;

  const schools = amenities.filter(a => a.type === 'Trường học' && inRadius(a));
  const hospitals = amenities.filter(a => a.type === 'Bệnh viện' && inRadius(a));
  const malls = amenities.filter(a => a.type === 'Trung tâm thương mại' && inRadius(a));

  const getMockCount = (base) => {
    let m = filter === '1km' ? 0.3 : filter === '3km' ? 0.7 : 1;
    return Math.max(1, Math.ceil(base * m));
  };

  const schoolCount = schools.length || getMockCount(24);
  const hospitalCount = hospitals.length || getMockCount(6);
  const mallCount = malls.length || getMockCount(8);
  const parkCount = getMockCount(5);
  const marketCount = getMockCount(12);
  const restaurantCount = getMockCount(45);
  const gymCount = getMockCount(18);

  const statItems = [
    { label: 'Trường học', count: schoolCount, icon: GraduationCap, color: 'purple' },
    { label: 'Bệnh viện', count: hospitalCount, icon: Activity, color: 'red' },
    { label: 'Trung tâm TM', count: mallCount, icon: ShoppingBag, color: 'blue' },
    { label: 'Công viên', count: parkCount, icon: TreePine, color: 'green' },
    { label: 'Siêu thị', count: marketCount, icon: ShoppingCart, color: 'teal' },
    { label: 'Nhà hàng', count: restaurantCount, icon: Utensils, color: 'pink' },
    { label: 'Gym & Yoga', count: gymCount, icon: Dumbbell, color: 'indigo' },
  ];

  return (
    <div className="apd-block">
      <div className="apd-block-header">
        <h3>Tiện ích xung quanh</h3>
        <div className="aw-filters-modern">
          <button className={`aw-filter-modern ${filter === '1km' ? 'active' : ''}`} onClick={() => setFilter('1km')}>1km</button>
          <button className={`aw-filter-modern ${filter === '3km' ? 'active' : ''}`} onClick={() => setFilter('3km')}>3km</button>
          <button className={`aw-filter-modern ${filter === '5km' ? 'active' : ''}`} onClick={() => setFilter('5km')}>5km</button>
        </div>
      </div>
      
      <div className="aw-stats-row-modern">
        {statItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div className="aw-stat-modern" key={idx}>
              <div className={`aw-stat-icon-modern ${item.color}`}><Icon size={22} strokeWidth={2.5}/></div>
              <div className="aw-stat-info-modern">
                <span className="aw-stat-label-modern">{item.label}</span>
                <span className="aw-stat-val-modern">{item.count}</span>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="aw-details-grid-modern">
        {/* Schools */}
        <div className="aw-detail-col-modern">
          <h4 className="aw-col-title-modern"><GraduationCap size={18} className="icon"/> Trường học nổi bật</h4>
          <ul className="aw-list-modern">
            {schools.length > 0 ? schools.map(s => (
              <li key={s.id}><span className="aw-list-name-modern">{s.name}</span> <span className="aw-list-dist-modern">{s.distance}</span></li>
            )) : (
              <li style={{color: '#94A3B8', background: 'transparent', border: 'none'}}>Không có dữ liệu trong bán kính này</li>
            )}
          </ul>
        </div>
        
        {/* Hospitals */}
        <div className="aw-detail-col-modern">
          <h4 className="aw-col-title-modern"><Activity size={18} className="icon"/> Bệnh viện nổi bật</h4>
          <ul className="aw-list-modern">
            {hospitals.length > 0 ? hospitals.map(s => (
              <li key={s.id}><span className="aw-list-name-modern">{s.name}</span> <span className="aw-list-dist-modern">{s.distance}</span></li>
            )) : (
              <li style={{color: '#94A3B8', background: 'transparent', border: 'none'}}>Không có dữ liệu trong bán kính này</li>
            )}
          </ul>
        </div>
        
        {/* Malls */}
        <div className="aw-detail-col-modern">
          <h4 className="aw-col-title-modern"><ShoppingBag size={18} className="icon"/> Trung tâm thương mại</h4>
          <ul className="aw-list-modern">
            {malls.length > 0 ? malls.map(s => (
              <li key={s.id}><span className="aw-list-name-modern">{s.name}</span> <span className="aw-list-dist-modern">{s.distance}</span></li>
            )) : (
              <li style={{color: '#94A3B8', background: 'transparent', border: 'none'}}>Không có dữ liệu trong bán kính này</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AmenitiesWidget;
