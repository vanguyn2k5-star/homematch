import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, Plus, Edit, Trash2, CheckCircle, 
  Clock, Eye, RefreshCw, X, FileText, Image as ImageIcon 
} from 'lucide-react';
import { articleService } from '../../services/articleService';
import './AdminUsers.css';

const AdminArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Kiến trúc',
    tags: '',
    thumbnailUrl: '',
    status: 'Published',
    content: ''
  });

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const data = await articleService.getAllArticlesAdmin(searchTerm, statusFilter, categoryFilter);
      setArticles(data || []);
    } catch (error) {
      console.error(error);
      alert(error.message || 'Lỗi khi tải bài viết');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchArticles();
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, statusFilter, categoryFilter]);

  const handleOpenAdd = () => {
    setEditingArticle(null);
    setFormData({
      title: '',
      category: 'Kiến trúc',
      tags: '',
      thumbnailUrl: '',
      status: 'Published',
      content: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (article) => {
    setEditingArticle(article);
    setFormData({
      title: article.Title || '',
      category: article.Category || 'Kiến trúc',
      tags: article.Tags || '',
      thumbnailUrl: article.ThumbnailUrl || '',
      status: article.Status || 'Published',
      content: article.Content || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Vui lòng nhập tiêu đề bài viết');
      return;
    }

    setSubmitting(true);
    try {
      if (editingArticle) {
        await articleService.updateArticleAdmin(editingArticle.ArticleId, formData);
        alert('Cập nhật bài viết thành công');
      } else {
        await articleService.createArticleAdmin(formData);
        alert('Tạo bài viết mới thành công');
      }
      setIsModalOpen(false);
      fetchArticles();
    } catch (err) {
      alert(err.message || 'Lỗi khi lưu bài viết');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Published' ? 'Draft' : 'Published';
    const actionText = newStatus === 'Published' ? 'Xuất bản bài viết' : 'Chuyển về Bản nháp';
    if (!window.confirm(`Xác nhận ${actionText}?`)) return;

    try {
      await articleService.changeArticleStatusAdmin(id, newStatus);
      fetchArticles();
    } catch (err) {
      alert(err.message || 'Lỗi cập nhật trạng thái');
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Bạn có chắc chắn muốn xóa bài viết "${title}"?`)) return;
    try {
      await articleService.deleteArticleAdmin(id);
      fetchArticles();
    } catch (err) {
      alert(err.message || 'Lỗi xóa bài viết');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Quản lý Bài viết & Tin tức</h1>
          <p className="admin-page-desc">Quản lý các bài viết kiến thức kiến trúc, cẩm nang xây nhà và tin tức thị trường BĐS.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="admin-btn primary" onClick={handleOpenAdd}>
            <Plus size={16} /> Viết bài mới
          </button>
          <button className="admin-btn secondary" onClick={fetchArticles} title="Làm mới">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm tiêu đề, tác giả..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <select 
              value={categoryFilter} 
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', fontSize: '13px' }}
            >
              <option value="All">Tất cả chuyên mục</option>
              <option value="Kiến trúc">Kiến trúc</option>
              <option value="Thị trường BĐS">Thị trường BĐS</option>
              <option value="Phong thủy">Phong thủy</option>
              <option value="Pháp lý">Pháp lý</option>
              <option value="Tin tức">Tin tức</option>
            </select>

            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', fontSize: '13px' }}
            >
              <option value="All">Tất cả trạng thái</option>
              <option value="Published">Đã xuất bản</option>
              <option value="Draft">Bản nháp</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Hình ảnh</th>
                <th>Tiêu đề bài viết</th>
                <th>Chuyên mục</th>
                <th>Tác giả</th>
                <th>Lượt xem</th>
                <th>Ngày tạo</th>
                <th>Trạng thái</th>
                <th className="text-right" style={{ width: '130px' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-8">
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                      <RefreshCw size={18} className="animate-spin" /> Đang tải bài viết từ cơ sở dữ liệu...
                    </div>
                  </td>
                </tr>
              ) : articles.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-8">
                    <div style={{ color: '#64748b' }}>
                      <FileText size={32} style={{ margin: '0 auto 8px', color: '#cbd5e1' }} />
                      <p>Không có bài viết nào phù hợp.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                articles.map(item => (
                  <tr key={item.ArticleId}>
                    <td>
                      {item.ThumbnailUrl ? (
                        <img 
                          src={item.ThumbnailUrl} 
                          alt="" 
                          style={{ width: '48px', height: '36px', borderRadius: '6px', objectFit: 'cover' }}
                          onError={(e) => { e.target.src = '/images/News/featured-article.png'; }}
                        />
                      ) : (
                        <div style={{ width: '48px', height: '36px', borderRadius: '6px', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <ImageIcon size={16} color="#94a3b8" />
                        </div>
                      )}
                    </td>
                    <td>
                      <span className="font-semibold" style={{ color: '#0f172a' }}>{item.Title}</span>
                      {item.Tags && <div style={{ fontSize: '11px', color: '#94a3b8' }}>Tags: {item.Tags}</div>}
                    </td>
                    <td>
                      <span style={{ fontSize: '12px', background: '#f1f5f9', padding: '3px 8px', borderRadius: '6px', color: '#475569', fontWeight: 500 }}>
                        {item.Category}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: '13px', color: '#334155' }}>{item.AuthorName || 'Admin'}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>{item.ViewCount || 0}</span>
                    </td>
                    <td style={{ fontSize: '12px', color: '#64748b' }}>{formatDate(item.CreatedAt)}</td>
                    <td>
                      {item.Status === 'Published' ? (
                        <span className="badge success" style={{ cursor: 'pointer' }} onClick={() => handleToggleStatus(item.ArticleId, item.Status)}>
                          Đã xuất bản
                        </span>
                      ) : (
                        <span className="badge warning" style={{ cursor: 'pointer' }} onClick={() => handleToggleStatus(item.ArticleId, item.Status)}>
                          Bản nháp
                        </span>
                      )}
                    </td>
                    <td className="text-right">
                      <div className="action-buttons">
                        <button className="action-btn text-blue" title="Sửa bài viết" onClick={() => handleOpenEdit(item)}>
                          <Edit size={16} />
                        </button>
                        <button className="action-btn text-red" title="Xóa bài viết" onClick={() => handleDelete(item.ArticleId, item.Title)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Article Modal */}
      {isModalOpen && (
        <div className="modal-overlay" style={{
          position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px'
        }}>
          <div style={{
            background: '#ffffff', borderRadius: '14px', width: '100%', maxWidth: '720px',
            maxHeight: '90vh', overflowY: 'auto', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>
                {editingArticle ? 'Chỉnh sửa bài viết' : 'Viết bài mới'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#64748b" />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                  Tiêu đề bài viết *
                </label>
                <input 
                  type="text" 
                  value={formData.title} 
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Nhập tiêu đề hấp dẫn cho bài viết..."
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px' }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                    Chuyên mục
                  </label>
                  <select 
                    value={formData.category} 
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px' }}
                  >
                    <option value="Kiến trúc">Kiến trúc</option>
                    <option value="Thị trường BĐS">Thị trường BĐS</option>
                    <option value="Phong thủy">Phong thủy</option>
                    <option value="Pháp lý">Pháp lý</option>
                    <option value="Tin tức">Tin tức</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                    Trạng thái
                  </label>
                  <select 
                    value={formData.status} 
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px' }}
                  >
                    <option value="Published">Xuất bản ngay</option>
                    <option value="Draft">Lưu bản nháp</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                    Ảnh đại diện (URL)
                  </label>
                  <input 
                    type="text" 
                    value={formData.thumbnailUrl} 
                    onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                    placeholder="/images/News/featured-article.png hoặc URL ảnh..."
                    style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                    Thẻ từ khóa (Tags)
                  </label>
                  <input 
                    type="text" 
                    value={formData.tags} 
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="VD: Nhà đẹp, Kiến trúc, TP.HCM"
                    style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                  Nội dung bài viết (HTML / Text)
                </label>
                <textarea 
                  rows={8}
                  value={formData.content} 
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Nhập nội dung bài viết chi tiết..."
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', fontFamily: 'inherit' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
                <button type="button" className="admin-btn secondary" onClick={() => setIsModalOpen(false)}>
                  Hủy
                </button>
                <button type="submit" className="admin-btn primary" disabled={submitting}>
                  {submitting ? 'Đang lưu...' : (editingArticle ? 'Cập nhật' : 'Tạo bài viết')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminArticles;
