import React, { useState, useEffect } from 'react';
import { 
  Search, RefreshCw, Calculator, TrendingUp, DollarSign, 
  MapPin, User, Calendar, CheckCircle, Home, Layers, Eye, X
} from 'lucide-react';
import { aiAdminService } from '../../services/aiAdminService';
import './AdminUsers.css';

const AdminPredictions = () => {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProposal, setSelectedProposal] = useState(null);

  const fetchProposals = async () => {
    setLoading(true);
    try {
      const data = await aiAdminService.getAiPredictionsAdmin();
      setProposals(data || []);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Lỗi khi tải lịch sử dự đoán');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProposals();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price || 0);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const filtered = proposals.filter(p => {
    const q = searchTerm.toLowerCase();
    return (
      (p.Title && p.Title.toLowerCase().includes(q)) ||
      (p.CustomerName && p.CustomerName.toLowerCase().includes(q)) ||
      (p.Location && p.Location.toLowerCase().includes(q)) ||
      (p.ArchStyle && p.ArchStyle.toLowerCase().includes(q))
    );
  });

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Lịch sử Dự đoán & Dự toán AI</h1>
          <p className="admin-page-desc">Theo dõi các phương án thiết kế, phân tích dự toán chi phí xây dựng từ AI Home Advisor.</p>
        </div>
        <button className="admin-btn secondary" onClick={fetchProposals}>
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Làm mới
        </button>
      </div>

      {/* Stats Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '8px' }}>
        <div className="admin-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
            <Calculator size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>Tổng phương án AI</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a' }}>{proposals.length}</div>
          </div>
        </div>

        <div className="admin-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
            <DollarSign size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>Trung bình dự toán</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#059669' }}>
              {proposals.length > 0 
                ? formatPrice(proposals.reduce((sum, p) => sum + (p.EstimatedCost || 0), 0) / proposals.length) 
                : '0 ₫'}
            </div>
          </div>
        </div>

        <div className="admin-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#faf5ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7' }}>
            <Home size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>Trung bình diện tích sàn</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#7c3aed' }}>
              {proposals.length > 0
                ? Math.round(proposals.reduce((sum, p) => sum + (p.TotalFloorArea || 0), 0) / proposals.length) + ' m²'
                : '0 m²'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="admin-card">
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm theo tiêu đề, khách hàng, khu vực..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th>Mã PA</th>
                <th>Phương án đề xuất</th>
                <th>Khách hàng</th>
                <th>Khu vực</th>
                <th>Phong cách</th>
                <th>Quy mô</th>
                <th>Ngân sách KH</th>
                <th>Dự toán AI</th>
                <th>Thời gian</th>
                <th className="text-right">Chi tiết</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="10" className="text-center py-8">
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                      <RefreshCw size={18} className="animate-spin" /> Đang tải lịch sử dự đoán từ SQL Server...
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan="10" className="text-center py-8" style={{ color: '#64748b' }}>
                    Chưa có phương án dự toán AI nào phù hợp.
                  </td>
                </tr>
              ) : (
                filtered.map(p => (
                  <tr key={p.ProposalId}>
                    <td className="font-semibold text-blue-600">#{p.ProposalId}</td>
                    <td>
                      <span className="font-semibold" style={{ color: '#0f172a' }}>{p.Title || 'Phương án nhà'}</span>
                      {p.Goal && <div style={{ fontSize: '11px', color: '#64748b' }}>{p.Goal}</div>}
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: 600 }}>{p.CustomerName || 'Khách vãng lai'}</span>
                        <span style={{ fontSize: '11px', color: '#94a3b8' }}>{p.Email || '—'}</span>
                      </div>
                    </td>
                    <td>
                      <span style={{ fontSize: '12px', color: '#475569', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={12} color="#94a3b8" /> {p.Location || 'TP.HCM'}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: '12px', background: '#f1f5f9', padding: '2px 8px', borderRadius: '4px' }}>
                        {p.ArchStyle || 'Hiện đại'}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: '12px', color: '#334155' }}>
                        {p.Floors || 1} tầng • {p.TotalFloorArea || p.BuildArea || 0} m²
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: '13px', color: '#475569' }}>
                        {p.UserBudget ? formatPrice(p.UserBudget) : '—'}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, color: '#059669' }}>
                        {formatPrice(p.EstimatedCost)}
                      </span>
                    </td>
                    <td style={{ fontSize: '12px', color: '#64748b' }}>{formatDate(p.CreatedAt)}</td>
                    <td className="text-right">
                      <button 
                        className="action-btn text-blue" 
                        title="Xem chi tiết phương án"
                        onClick={() => setSelectedProposal(p)}
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProposal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px'
        }} onClick={() => setSelectedProposal(null)}>
          <div style={{
            background: '#ffffff', borderRadius: '16px', width: '100%', maxWidth: '640px',
            maxHeight: '90vh', overflowY: 'auto', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calculator size={20} className="text-blue-600" />
                <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Phương án #{selectedProposal.ProposalId}: {selectedProposal.Title}</h2>
              </div>
              <button onClick={() => setSelectedProposal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#64748b" />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13px', color: '#334155' }}>
              <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div><strong>Người yêu cầu:</strong> {selectedProposal.CustomerName || 'Chưa cập nhật'}</div>
                <div><strong>Email:</strong> {selectedProposal.Email || '—'}</div>
                <div><strong>Khu vực xây dựng:</strong> {selectedProposal.Location || 'TP.HCM'}</div>
                <div><strong>Phong cách kiến trúc:</strong> {selectedProposal.ArchStyle || 'Hiện đại'}</div>
              </div>

              <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div><strong>Diện tích đất:</strong> {selectedProposal.LandArea || 0} m²</div>
                <div><strong>Diện tích xây dựng:</strong> {selectedProposal.BuildArea || 0} m²</div>
                <div><strong>Tổng diện tích sàn:</strong> {selectedProposal.TotalFloorArea || 0} m²</div>
                <div><strong>Số tầng:</strong> {selectedProposal.Floors || 1} tầng</div>
                <div><strong>Số phòng ngủ:</strong> {selectedProposal.Bedrooms || 0} phòng</div>
                <div><strong>Số phòng tắm:</strong> {selectedProposal.Bathrooms || 0} phòng</div>
              </div>

              <div style={{ background: '#ecfdf5', padding: '16px', borderRadius: '10px', border: '1px solid #a7f3d0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ color: '#047857', fontWeight: 600 }}>Dự toán kinh phí AI đề xuất:</div>
                  <div style={{ fontSize: '22px', fontWeight: 700, color: '#065f46' }}>{formatPrice(selectedProposal.EstimatedCost)}</div>
                </div>
                <div>
                  <div style={{ color: '#64748b', fontSize: '12px' }}>Ngân sách khách hàng:</div>
                  <div style={{ fontWeight: 600 }}>{selectedProposal.UserBudget ? formatPrice(selectedProposal.UserBudget) : 'Chưa định mức'}</div>
                </div>
              </div>

              <div style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'right' }}>
                Khởi tạo lúc: {formatDate(selectedProposal.CreatedAt)}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button className="admin-btn secondary" onClick={() => setSelectedProposal(null)}>
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPredictions;
