import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, MoreVertical, Star, FolderPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import './MyProjectsMain.css';

const MyProjectsMain = ({ parentStatusFilter }) => {
  const navigate = useNavigate();
  const { myProjects } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');
  const [typeFilter, setTypeFilter] = useState('Tất cả');
  const [sortOrder, setSortOrder] = useState('Mới nhất');
  const [allProjects, setAllProjects] = useState([]);

  useEffect(() => {
    const loadedProjects = [...(myProjects || [])];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('customizeDraft:')) {
        try {
          const savedData = JSON.parse(localStorage.getItem(key));
          const config = savedData.configuration;
          loadedProjects.unshift({
            id: key,
            isCustom: true,
            designId: savedData.designId,
            img: '/images/thiet-ke/design-1.jpg',
            name: `Bản thiết kế cá nhân hóa #${savedData.designId}`,
            location: 'Bản nháp tùy chỉnh',
            size: `${config.frontage}x${config.depth}m`,
            specs: `${config.floors} tầng, ${config.bedrooms} PN`,
            archName: 'Của bạn',
            archRating: '-',
            archAvatar: 'https://i.pravatar.cc/150?u=user',
            status: 'Tư vấn',
            statusColor: 'blue',
            progress: 0,
            date: `Cập nhật: ${new Date(savedData.updatedAt).toLocaleDateString('vi-VN')}`
          });
        } catch (e) {
          // ignore
        }
      }
    }
    setAllProjects(loadedProjects);
  }, [myProjects]);

  const [openDropdown, setOpenDropdown] = useState(null);

  const statuses = ['Tất cả', 'Tư vấn', 'Thiết kế', 'Thi công', 'Hoàn thành'];
  const types = ['Tất cả', 'Biệt thự', 'Nhà phố', 'Căn hộ', 'Khác'];
  const sorts = ['Mới nhất', 'Cũ nhất', 'Tiến độ cao', 'Tiến độ thấp'];

  const toggleDropdown = (name) => {
    setOpenDropdown(prev => prev === name ? null : name);
  };

  // Close dropdown when clicking outside could be added, but for simplicity we can just close on select.

  let filteredProjects = allProjects.filter(p => {
    if (searchTerm && !p.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    
    // Internal dropdown filter
    if (statusFilter !== 'Tất cả' && p.status !== statusFilter) return false;
    
    // Parent tags filter
    if (parentStatusFilter && parentStatusFilter !== 'Tất cả dự án' && p.status !== parentStatusFilter) return false;

    if (typeFilter !== 'Tất cả' && p.propertyType !== typeFilter && !p.isCustom) return false;
    return true;
  });

  filteredProjects.sort((a, b) => {
    if (sortOrder === 'Tiến độ cao') return (b.progress || 0) - (a.progress || 0);
    if (sortOrder === 'Tiến độ thấp') return (a.progress || 0) - (b.progress || 0);
    return 0;
  });

  return (
    <main className="mp-main" onClick={() => setOpenDropdown(null)}>
      <div className="mp-search-filters" onClick={(e) => e.stopPropagation()}>
        <div className="mp-search-input">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Tìm kiếm dự án..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="mp-dropdown-wrap">
          <button className="mp-dropdown-btn" onClick={() => toggleDropdown('status')}>
            <span><span className="mp-dd-label">Trạng thái:</span> <span className="mp-dd-val">{statusFilter}</span></span> <ChevronDown size={16} className="mp-dd-icon" />
          </button>
          {openDropdown === 'status' && (
            <div className="mp-dropdown-menu">
              {statuses.map(s => (
                <div key={s} className={`mp-dropdown-item ${statusFilter === s ? 'active' : ''}`} onClick={() => { setStatusFilter(s); setOpenDropdown(null); }}>{s}</div>
              ))}
            </div>
          )}
        </div>

        <div className="mp-dropdown-wrap">
          <button className="mp-dropdown-btn" onClick={() => toggleDropdown('type')}>
            <span><span className="mp-dd-label">Loại công trình:</span> <span className="mp-dd-val">{typeFilter}</span></span> <ChevronDown size={16} className="mp-dd-icon" />
          </button>
          {openDropdown === 'type' && (
            <div className="mp-dropdown-menu">
              {types.map(t => (
                <div key={t} className={`mp-dropdown-item ${typeFilter === t ? 'active' : ''}`} onClick={() => { setTypeFilter(t); setOpenDropdown(null); }}>{t}</div>
              ))}
            </div>
          )}
        </div>

        <div className="mp-dropdown-wrap">
          <button className="mp-dropdown-btn" onClick={() => toggleDropdown('sort')}>
            <span className="mp-dd-val">{sortOrder}</span> <ChevronDown size={16} className="mp-dd-icon" />
          </button>
          {openDropdown === 'sort' && (
            <div className="mp-dropdown-menu">
              {sorts.map(s => (
                <div key={s} className={`mp-dropdown-item ${sortOrder === s ? 'active' : ''}`} onClick={() => { setSortOrder(s); setOpenDropdown(null); }}>{s}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mp-project-list">
        {allProjects.length === 0 ? (
          <div className="my-home-empty" style={{ gridColumn: '1 / -1' }}>
            <div className="empty-icon-wrap" style={{ background: '#F8FAFC', color: '#64748B' }}>
              <FolderPlus size={32} />
            </div>
            <h3>Chưa có dự án nào</h3>
            <p>Bắt đầu tạo dự án để quản lý quá trình thiết kế và xây dựng ngôi nhà của bạn.</p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn-add-home" onClick={() => navigate('/thiet-ke')}>Khám phá thiết kế</button>
            </div>
          </div>
        ) : filteredProjects.length > 0 ? filteredProjects.map((p, idx) => (
          <div key={p.id || idx} className="mp-pcard" onClick={() => p.isCustom ? navigate(`/thiet-ke/${p.designId}/tuy-chinh?draftId=${p.id.split(':')[1]}`) : navigate(`/my-projects/${p.id}`)} style={{ cursor: 'pointer' }}>
            <img src={p.img || p.coverImage || '/modern_villa_project_banner.jpg'} alt={p.name} className="mp-pcard-img" />
            <div className="mp-pcard-body">
              <h3 className="mp-pcard-title">{p.name}</h3>
              <p className="mp-pcard-meta">
                {[
                  p.location || p.address,
                  p.size || (p.area ? `${p.area}m²` : null),
                  p.specs || (p.bedrooms ? `${p.bedrooms} PN` : null)
                ].filter(Boolean).join(' • ')}
              </p>
              <div className="mp-pcard-arch">
                <img src={p.archAvatar || 'https://i.pravatar.cc/150?u=a042581f4e29026704d'} alt={p.archName || 'KTS'} className="arch-avatar" />
                <span className="arch-name">{p.archName || 'Đang cập nhật'}</span>
                <Star size={12} fill="#F59E0B" color="#F59E0B" className="arch-star" />
                <span className="arch-rating">{p.archRating || '4.9'}</span>
              </div>
            </div>
            <div className="mp-pcard-right">
              <div className="mp-pcard-topright">
                <span className={`mp-pcard-badge ${p.statusColor || 'blue'}`}>{p.status || 'Tư vấn'}</span>
                <button className="mp-pcard-more"><MoreVertical size={16} /></button>
              </div>
              
              <div className="mp-pcard-prog-wrap">
                <div className="mp-pcard-prog-text">
                  <span className="prog-label">Tiến độ</span>
                  <span className={`prog-val ${p.statusColor || 'blue'}`}>{p.progress || 0}%</span>
                </div>
                <div className="mp-pcard-prog-bar">
                  <div className={`mp-pcard-prog-fill ${p.statusColor || 'blue'}`} style={{ width: `${p.progress || 0}%` }}></div>
                </div>
              </div>
              
              <div className="mp-pcard-date">{p.date || 'Mới tạo'}</div>
            </div>
          </div>
        )) : (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b', gridColumn: '1 / -1' }}>Không tìm thấy dự án nào phù hợp với bộ lọc hiện tại.</div>
        )}
      </div>
    </main>
  );
};

export default MyProjectsMain;
