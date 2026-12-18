import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Settings, Image as ImageIcon, Briefcase, Calendar, Trash2 } from 'lucide-react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import { useAppContext } from '../../context/AppContext';
import './MyHome.css'; // Reuse CSS

const MyHomeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { myHomes, removeMyHome } = useAppContext();
  
  const home = myHomes.find(h => h.id === id);

  if (!home) {
    return (
      <div className="my-home-page">
        <DashboardHeader />
        <div className="my-home-body">
          <DashboardSidebar />
          <main className="my-home-main">
            <div className="my-home-empty">
              <h3>Không tìm thấy ngôi nhà</h3>
              <p>Ngôi nhà này không tồn tại hoặc đã bị xóa.</p>
              <button className="btn-add-home" onClick={() => navigate('/my-home')}>
                Quay lại My Home
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa ngôi nhà này khỏi My Home không?')) {
      removeMyHome(home.id);
      navigate('/my-home');
    }
  };

  return (
    <div className="my-home-page">
      <DashboardHeader />
      <div className="my-home-body">
        <DashboardSidebar />
        <main className="my-home-main">
          <div className="design-breadcrumb-v2" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', color: '#64748B', fontSize: '14px' }}>
            <Link to="/dashboard" style={{ color: '#64748B', textDecoration: 'none' }}>Dashboard</Link>
            <ChevronRight size={14} />
            <Link to="/my-home" style={{ color: '#64748B', textDecoration: 'none' }}>My Home</Link>
            <ChevronRight size={14} />
            <span style={{ color: '#0F172A', fontWeight: '500' }}>{home.name}</span>
          </div>

          <div className="my-home-header">
            <div>
              <h1>{home.name}</h1>
              <p>{home.address}</p>
            </div>
            <div className="my-home-actions">
              <button className="ahm-btn-cancel" style={{ display: 'flex', alignItems: 'center', gap: '6px' }} onClick={handleDelete}>
                <Trash2 size={16} /> Bỏ khỏi My Home
              </button>
              <button className="btn-add-home">
                <Settings size={18} /> Cài đặt
              </button>
            </div>
          </div>

          <div className="my-home-grid" style={{ gridTemplateColumns: '2fr 1fr' }}>
            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="home-card" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Tổng quan</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <p style={{ color: '#64748B', fontSize: '13px', marginBottom: '4px' }}>Trạng thái</p>
                    <p style={{ fontWeight: '600' }}>{home.relationship}</p>
                  </div>
                  <div>
                    <p style={{ color: '#64748B', fontSize: '13px', marginBottom: '4px' }}>Loại hình</p>
                    <p style={{ fontWeight: '600' }}>{home.propertyType}</p>
                  </div>
                  <div>
                    <p style={{ color: '#64748B', fontSize: '13px', marginBottom: '4px' }}>Diện tích</p>
                    <p style={{ fontWeight: '600' }}>{home.area} m²</p>
                  </div>
                  <div>
                    <p style={{ color: '#64748B', fontSize: '13px', marginBottom: '4px' }}>Phòng</p>
                    <p style={{ fontWeight: '600' }}>{home.bedrooms} PN, {home.bathrooms} WC</p>
                  </div>
                </div>
              </div>

              <div className="home-card" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ImageIcon size={20} color="#3B82F6" /> Ảnh & Thiết kế
                </h3>
                <img src={home.coverImage} alt={home.name} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px' }} />
              </div>
            </div>

            {/* Right Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="home-card" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Briefcase size={20} color="#10B981" /> Dự án liên quan
                </h3>
                <div className="db-empty-state compact">
                  <p>Chưa có dự án nào liên kết với ngôi nhà này.</p>
                  <button className="btn-view-home" style={{ marginTop: '12px' }} onClick={() => navigate('/thiet-ke')}>Tìm thiết kế</button>
                </div>
              </div>

              <div className="home-card" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={20} color="#F59E0B" /> Lịch hẹn
                </h3>
                <div className="db-empty-state compact">
                  <p>Không có lịch hẹn sắp tới.</p>
                  <button className="btn-view-home" style={{ marginTop: '12px' }} onClick={() => navigate('/kien-truc-su')}>Đặt lịch chuyên gia</button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MyHomeDetail;
