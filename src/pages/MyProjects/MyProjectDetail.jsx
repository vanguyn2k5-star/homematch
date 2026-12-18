import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, LayoutDashboard, Clock, DollarSign, Calendar, Trash2, Home, User as UserIcon, Edit2, X, MapPin, Maximize, Activity } from 'lucide-react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import MyProjectsSidebar from './components/MyProjectsSidebar';
import { useAppContext } from '../../context/AppContext';
import './MyProjects.css';

const EditProjectModal = ({ isOpen, onClose, project }) => {
  const { updateMyProject, myHomes } = useAppContext();
  const [formData, setFormData] = useState({
    name: project.name || '',
    status: project.status || 'Tư vấn',
    progress: project.progress || 0,
    budget: project.budget || '',
    homeId: project.homeId || '',
    archName: project.archName || '',
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMyProject(project.id, {
      ...formData,
      progress: parseInt(formData.progress, 10) || 0,
    });
    onClose();
  };

  return (
    <div className="add-home-modal-overlay" onClick={onClose}>
      <div className="add-home-modal" onClick={e => e.stopPropagation()}>
        <div className="ahm-header">
          <h3>Cập nhật dự án</h3>
          <button className="ahm-close" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="ahm-body">
            <div className="ahm-form-group">
              <label>Tên dự án</label>
              <input type="text" className="ahm-input" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="ahm-form-group">
              <label>Trạng thái</label>
              <select className="ahm-select" name="status" value={formData.status} onChange={handleChange}>
                <option value="Tư vấn">Tư vấn</option>
                <option value="Thiết kế">Thiết kế</option>
                <option value="Thi công">Thi công</option>
                <option value="Hoàn thành">Hoàn thành</option>
                <option value="Tạm dừng">Tạm dừng</option>
                <option value="Đã hủy">Đã hủy</option>
              </select>
            </div>
            <div className="ahm-form-group">
              <label>Tiến độ (%)</label>
              <input type="number" min="0" max="100" className="ahm-input" name="progress" value={formData.progress} onChange={handleChange} />
            </div>
            <div className="ahm-form-group">
              <label>Ngân sách (Tỷ VND)</label>
              <input type="text" className="ahm-input" name="budget" value={formData.budget} onChange={handleChange} placeholder="Vd: 2.5" />
            </div>
            <div className="ahm-form-group">
              <label>Tên Kiến trúc sư</label>
              <input type="text" className="ahm-input" name="archName" value={formData.archName} onChange={handleChange} placeholder="Vd: Nguyễn Văn A" />
            </div>
            <div className="ahm-form-group">
              <label>Liên kết My Home</label>
              <select className="ahm-select" name="homeId" value={formData.homeId} onChange={handleChange}>
                <option value="">-- Không liên kết --</option>
                {myHomes?.map(h => (
                  <option key={h.id} value={h.id}>{h.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="ahm-footer">
            <button type="button" onClick={onClose} className="ahm-btn-cancel">Hủy</button>
            <button type="submit" className="ahm-btn-submit">Lưu thay đổi</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MyProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { myProjects, removeMyProject, myHomes } = useAppContext();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const project = myProjects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="mp-page">
        <DashboardHeader />
        <div className="mp-body">
          <MyProjectsSidebar />
          <div className="mp-content-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <h3>Không tìm thấy dự án</h3>
              <p style={{ color: '#64748B', marginBottom: '20px' }}>Dự án này không tồn tại hoặc đã bị xóa.</p>
              <button className="mp-create-btn" onClick={() => navigate('/my-projects')}>Quay lại My Projects</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa dự án này? Thao tác không thể phục hồi.')) {
      removeMyProject(project.id);
      navigate('/my-projects');
    }
  };

  const relatedHome = myHomes.find(h => h.id === project.homeId);
  const coverImage = project.img || project.coverImage || '/modern_villa_project_banner.jpg';
  const displayProgress = project.progress || 0;

  return (
    <div className="mp-page">
      <DashboardHeader />
      <div className="mp-body">
        <MyProjectsSidebar />
        
        <div className="mp-content-wrapper mp-detail-wrapper">
          {/* Breadcrumb */}
          <div className="mp-detail-breadcrumb">
            <Link to="/dashboard">Dashboard</Link>
            <ChevronRight size={14} />
            <Link to="/my-projects">My Projects</Link>
            <ChevronRight size={14} />
            <span>{project.name}</span>
          </div>

          {/* Hero Section */}
          <div className="mp-detail-hero" style={{ backgroundImage: `url(${coverImage})` }}>
            <div className="mp-hero-overlay"></div>
            <div className="mp-hero-content">
              <div className="mp-hero-left">
                <span className={`mp-hero-badge ${project.statusColor || 'blue'}`}>{project.status}</span>
                <h1 className="mp-hero-title">{project.name}</h1>
                <div className="mp-hero-meta">
                  {project.location && <span className="meta-item"><MapPin size={16} /> {project.location}</span>}
                  {project.size && <span className="meta-item"><Maximize size={16} /> {project.size}</span>}
                  {project.propertyType && <span className="meta-item"><Home size={16} /> {project.propertyType}</span>}
                </div>
              </div>
              <div className="mp-hero-right">
                <button className="mp-btn-edit" onClick={() => setIsEditModalOpen(true)}>
                  <Edit2 size={16} /> Cập nhật
                </button>
                <button className="mp-btn-delete" onClick={handleDelete}>
                  <Trash2 size={16} /> Xóa
                </button>
              </div>
            </div>
          </div>

          <div className="mp-detail-grid">
            {/* Left Column */}
            <div className="mp-col-main">
              {/* Progress Card */}
              <div className="mp-card mp-progress-card">
                <div className="mp-card-header">
                  <h3><Activity size={20} className="icon-blue" /> Tiến độ dự án</h3>
                  <span className="mp-last-updated">Cập nhật: {project.date || 'Gần đây'}</span>
                </div>
                <div className="mp-progress-content">
                  <div className="mp-progress-info">
                    <span className="mp-progress-label">Hoàn thành</span>
                    <span className={`mp-progress-value ${project.statusColor || 'blue'}`}>{displayProgress}%</span>
                  </div>
                  <div className="mp-progress-bar-bg">
                    <div className={`mp-progress-bar-fill ${project.statusColor || 'blue'}`} style={{ width: `${displayProgress}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Related Home */}
              <div className="mp-card">
                <div className="mp-card-header">
                  <h3><Home size={20} className="icon-orange" /> Bất động sản liên kết</h3>
                </div>
                {relatedHome ? (
                  <div className="mp-related-item">
                    <div className="mp-related-info">
                      <div className="mp-related-icon"><Home size={20} /></div>
                      <div>
                        <h4>{relatedHome.name}</h4>
                        <p>{relatedHome.address}</p>
                      </div>
                    </div>
                    <button className="mp-btn-outline" onClick={() => navigate(`/my-home/${relatedHome.id}`)}>Xem nhà</button>
                  </div>
                ) : (
                  <div className="mp-empty-state">
                    Chưa liên kết với tài sản nào trong My Home.
                  </div>
                )}
              </div>

              {/* Architect */}
              <div className="mp-card">
                <div className="mp-card-header">
                  <h3><UserIcon size={20} className="icon-purple" /> Kiến trúc sư phụ trách</h3>
                </div>
                <div className="mp-related-item">
                  <div className="mp-related-info">
                    <img src={project.archAvatar || 'https://i.pravatar.cc/150?u=a042581f4e29026704d'} alt="KTS" className="mp-arch-avatar" />
                    <div>
                      <h4>{project.archName || 'Chưa chọn KTS'}</h4>
                      <p>Vai trò: Trưởng nhóm thiết kế</p>
                    </div>
                  </div>
                  {project.archName && (
                    <button className="mp-btn-outline" onClick={() => navigate('/kien-truc-su')}>Hồ sơ</button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="mp-col-side">
              {/* Budget */}
              <div className="mp-card mp-budget-card">
                <div className="mp-card-header">
                  <h3><DollarSign size={20} className="icon-green" /> Ngân sách</h3>
                </div>
                <div className="mp-budget-content">
                  <p className="mp-budget-label">Tổng chi phí ước tính</p>
                  <p className="mp-budget-value">{project.budget ? `${project.budget} Tỷ` : 'Đang cập nhật'}</p>
                </div>
                <button className="mp-btn-full" onClick={() => navigate('/du-doan/xay-nha')}>Lập dự toán mới</button>
              </div>

              {/* Timeline */}
              <div className="mp-card mp-timeline-card">
                <div className="mp-card-header">
                  <h3><Calendar size={20} className="icon-purple" /> Lịch trình</h3>
                </div>
                <div className="mp-timeline">
                  <div className="mp-timeline-item active">
                    <div className="mp-timeline-dot"></div>
                    <div className="mp-timeline-content">
                      <h4>Khởi tạo dự án</h4>
                      <p>{project.date || 'Gần đây'}</p>
                    </div>
                  </div>
                  <div className="mp-timeline-item">
                    <div className="mp-timeline-dot"></div>
                    <div className="mp-timeline-content">
                      <h4>Giai đoạn hiện tại</h4>
                      <p>{project.status}</p>
                    </div>
                  </div>
                  <div className="mp-timeline-item pending">
                    <div className="mp-timeline-dot"></div>
                    <div className="mp-timeline-content">
                      <h4>Bàn giao (Dự kiến)</h4>
                      <p>Chưa xác định</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <EditProjectModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} project={project} />
      </div>
    </div>
  );
};

export default MyProjectDetail;
