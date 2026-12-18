import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import MyProjectsSidebar from './components/MyProjectsSidebar';
import MyProjectsMain from './components/MyProjectsMain';
import MyProjectsRight from './components/MyProjectsRight';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import './MyProjects.css';

const AddProjectModal = ({ isOpen, onClose }) => {
  const { addMyProject, myHomes } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    status: 'Tư vấn',
    propertyType: 'Biệt thự',
    homeId: '',
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    
    addMyProject({
      ...formData,
      isCustom: false,
      progress: 0,
      statusColor: 'blue', // default
      date: `Tạo: ${new Date().toLocaleDateString('vi-VN')}`
    });
    setFormData({ name: '', status: 'Tư vấn', propertyType: 'Biệt thự', homeId: '' });
    onClose();
  };

  return (
    <div className="add-home-modal-overlay" onClick={onClose} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div className="add-home-modal" onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: '16px', width: '100%', maxWidth: '500px', overflow: 'hidden' }}>
        <div className="ahm-header" style={{ padding: '20px 24px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0F172A', margin: 0 }}>Tạo dự án mới</h3>
          <button className="ahm-close" onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="ahm-body" style={{ padding: '24px' }}>
            <div className="ahm-form-group" style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Tên dự án</label>
              <input type="text" className="ahm-input" style={{ width: '100%', padding: '10px 14px', border: '1px solid #CBD5E1', borderRadius: '8px' }} name="name" value={formData.name} onChange={handleChange} placeholder="Vd: Thiết kế nội thất chung cư" required />
            </div>
            <div className="ahm-form-group" style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Giai đoạn / Trạng thái</label>
              <select className="ahm-select" style={{ width: '100%', padding: '10px 14px', border: '1px solid #CBD5E1', borderRadius: '8px' }} name="status" value={formData.status} onChange={handleChange}>
                <option value="Tư vấn">Tư vấn</option>
                <option value="Thiết kế">Thiết kế</option>
                <option value="Thi công">Thi công</option>
                <option value="Hoàn thành">Hoàn thành</option>
                <option value="Tạm dừng">Tạm dừng</option>
                <option value="Đã hủy">Đã hủy</option>
              </select>
            </div>
            <div className="ahm-form-group" style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Loại hình</label>
              <select className="ahm-select" style={{ width: '100%', padding: '10px 14px', border: '1px solid #CBD5E1', borderRadius: '8px' }} name="propertyType" value={formData.propertyType} onChange={handleChange}>
                <option value="Biệt thự">Biệt thự</option>
                <option value="Nhà phố">Nhà phố</option>
                <option value="Căn hộ">Căn hộ</option>
                <option value="Khác">Khác</option>
              </select>
            </div>
            <div className="ahm-form-group" style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Liên kết với My Home</label>
              <select className="ahm-select" style={{ width: '100%', padding: '10px 14px', border: '1px solid #CBD5E1', borderRadius: '8px' }} name="homeId" value={formData.homeId} onChange={handleChange}>
                <option value="">-- Không liên kết --</option>
                {myHomes?.map(h => (
                  <option key={h.id} value={h.id}>{h.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="ahm-footer" style={{ padding: '20px 24px', borderTop: '1px solid #E2E8F0', display: 'flex', justifyContent: 'flex-end', gap: '12px', background: '#F8FAFC' }}>
            <button type="button" onClick={onClose} style={{ padding: '10px 20px', background: 'white', border: '1px solid #CBD5E1', borderRadius: '8px', cursor: 'pointer' }}>Hủy</button>
            <button type="submit" style={{ padding: '10px 20px', background: '#3B82F6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Hoàn tất</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MyProjects = () => {
  const { myProjects } = useAppContext();
  const [activeTab, setActiveTab] = useState('Tất cả dự án');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Parse localStorage for drafts to get accurate counts
  let realProjects = [...(myProjects || [])];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('customizeDraft:')) {
      realProjects.push({ status: 'Tư vấn' }); // Dummy just for counting
    }
  }

  const tags = [
    { label: 'Tất cả dự án', count: realProjects.length },
    { label: 'Tư vấn', count: realProjects.filter(p => p.status === 'Tư vấn').length },
    { label: 'Thiết kế', count: realProjects.filter(p => p.status === 'Thiết kế').length },
    { label: 'Thi công', count: realProjects.filter(p => p.status === 'Thi công').length },
    { label: 'Hoàn thành', count: realProjects.filter(p => p.status === 'Hoàn thành').length },
    { label: 'Tạm dừng', count: realProjects.filter(p => p.status === 'Tạm dừng').length },
    { label: 'Đã hủy', count: realProjects.filter(p => p.status === 'Đã hủy').length },
  ];

  return (
    <div className="mp-page">
      <DashboardHeader />
      <div className="mp-body">
        <MyProjectsSidebar />
        <div className="mp-content-wrapper">
          <div className="mp-top-header-area">
            <div className="mp-main-header">
              <div className="mp-mh-text">
                <h1>My Projects</h1>
                <p>Quản lý và theo dõi tất cả dự án của bạn tại HomeMatch.</p>
              </div>
              <button className="mp-create-btn" onClick={() => setIsModalOpen(true)}>
                <Plus size={16} /> Tạo dự án mới
              </button>
            </div>

            <div className="mp-filters-row">
              {tags.map((t, i) => (
                <button key={i} className={`mp-filter-tag ${activeTab === t.label ? 'active' : ''}`} onClick={() => setActiveTab(t.label)}>
                  {t.label} <span className="mp-filter-count">{t.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mp-split-layout">
            <MyProjectsMain parentStatusFilter={activeTab} />
            <MyProjectsRight />
          </div>
        </div>
      </div>
      <AddProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default MyProjects;
