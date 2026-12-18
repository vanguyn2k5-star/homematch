import React, { useState } from 'react';
import { Home, Plus, MapPin, Maximize2, BedDouble, Bath, MoreVertical, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import { useAppContext } from '../../context/AppContext';
import './MyHome.css';

const AddHomeModal = ({ isOpen, onClose }) => {
  const { addMyHome } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    relationship: 'OWNED',
    propertyType: 'Biệt thự',
    address: '',
    area: '',
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    
    // Add realistic dummy image and stats based on type
    const newHome = {
      ...formData,
      coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      bedrooms: 3,
      bathrooms: 2,
    };
    
    addMyHome(newHome);
    setFormData({
      name: '', relationship: 'OWNED', propertyType: 'Biệt thự', address: '', area: '',
    });
    onClose();
  };

  return (
    <div className="add-home-modal-overlay" onClick={onClose}>
      <div className="add-home-modal" onClick={e => e.stopPropagation()}>
        <div className="ahm-header">
          <h3>Thêm ngôi nhà</h3>
          <button className="ahm-close" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="ahm-body">
            <div className="ahm-form-group">
              <label>Trạng thái</label>
              <select className="ahm-select" name="relationship" value={formData.relationship} onChange={handleChange}>
                <option value="OWNED">Nhà đang sở hữu</option>
                <option value="PURCHASING">Đang trong quá trình mua</option>
                <option value="BUILDING">Đang xây dựng</option>
                <option value="DESIGNING">Đang thiết kế</option>
                <option value="INTERESTED">Đang quan tâm</option>
              </select>
            </div>
            <div className="ahm-form-group">
              <label>Tên ngôi nhà</label>
              <input type="text" className="ahm-input" name="name" value={formData.name} onChange={handleChange} placeholder="Vd: Biệt thự nghỉ dưỡng Đà Lạt" required />
            </div>
            <div className="ahm-form-group">
              <label>Loại hình</label>
              <select className="ahm-select" name="propertyType" value={formData.propertyType} onChange={handleChange}>
                <option value="Biệt thự">Biệt thự</option>
                <option value="Nhà phố">Nhà phố</option>
                <option value="Căn hộ">Căn hộ</option>
                <option value="Đất nền">Đất nền</option>
              </select>
            </div>
            <div className="ahm-form-group">
              <label>Địa chỉ</label>
              <input type="text" className="ahm-input" name="address" value={formData.address} onChange={handleChange} placeholder="Vd: Quận 2, TP. Hồ Chí Minh" />
            </div>
            <div className="ahm-form-group">
              <label>Diện tích (m²)</label>
              <input type="number" className="ahm-input" name="area" value={formData.area} onChange={handleChange} placeholder="Vd: 250" />
            </div>
          </div>
          <div className="ahm-footer">
            <button type="button" className="ahm-btn-cancel" onClick={onClose}>Hủy</button>
            <button type="submit" className="ahm-btn-submit">Hoàn tất thêm mới</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MyHome = () => {
  const { myHomes } = useAppContext();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const navigate = useNavigate();

  const getStatusText = (status) => {
    const map = {
      'OWNED': 'Đã sở hữu',
      'PURCHASING': 'Đang mua',
      'BUILDING': 'Đang xây dựng',
      'DESIGNING': 'Đang thiết kế',
      'INTERESTED': 'Đang quan tâm'
    };
    return map[status] || status;
  };

  return (
    <div className="my-home-page">
      <DashboardHeader />
      <div className="my-home-body">
        <DashboardSidebar />
        <main className="my-home-main">
          <div className="my-home-header">
            <div>
              <h1>My Home</h1>
              <p>Quản lý những ngôi nhà và hành trình xây dựng của bạn</p>
            </div>
            <div className="my-home-actions">
              <button className="btn-add-home" onClick={() => setIsAddModalOpen(true)}>
                <Plus size={18} /> Thêm nhà
              </button>
            </div>
          </div>

          {myHomes.length === 0 ? (
            <div className="my-home-empty">
              <div className="empty-icon-wrap">
                <Home size={32} />
              </div>
              <h3>Chưa có ngôi nhà nào</h3>
              <p>Bắt đầu thêm ngôi nhà của bạn để quản lý thiết kế, dự toán và hành trình xây dựng tại một nơi duy nhất.</p>
              <button className="btn-add-home" onClick={() => setIsAddModalOpen(true)}>
                <Plus size={18} /> Thêm nhà ngay
              </button>
            </div>
          ) : (
            <div className="my-home-grid">
              {myHomes.map(home => (
                <div key={home.id} className="home-card">
                  <div className={`home-card-badge status-${home.relationship}`}>
                    {getStatusText(home.relationship)}
                  </div>
                  <img src={home.coverImage} alt={home.name} className="home-card-cover" />
                  <div className="home-card-content">
                    <h3 className="home-card-title">{home.name}</h3>
                    {home.address && (
                      <div className="home-card-address">
                        <MapPin size={14} /> {home.address}
                      </div>
                    )}
                    <div className="home-card-specs">
                      {home.area && <span className="home-card-spec"><Maximize2 size={14} /> {home.area}m²</span>}
                      {home.bedrooms && <span className="home-card-spec"><BedDouble size={14} /> {home.bedrooms} PN</span>}
                      {home.bathrooms && <span className="home-card-spec"><Bath size={14} /> {home.bathrooms} WC</span>}
                    </div>
                    <div className="home-card-actions">
                      <button className="btn-view-home" onClick={() => navigate(`/my-home/${home.id}`)}>
                        Xem chi tiết
                      </button>
                      <button className="btn-more">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      <AddHomeModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
};

export default MyHome;
