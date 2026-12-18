import React, { useState, useEffect } from 'react';
import { 
  Search, MessageSquare, CheckCircle, AlertCircle, X, 
  HelpCircle, Clock, CheckCheck, RefreshCw, Send, User, Calendar
} from 'lucide-react';
import { supportService } from '../../services/supportService';

const AdminSupport = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Modal state for replying
  const [replyModalOpen, setReplyModalOpen] = useState(false);
  const [currentTicket, setCurrentTicket] = useState(null);
  const [replyContent, setReplyContent] = useState('');
  const [replyLoading, setReplyLoading] = useState(false);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const data = await supportService.getAllTicketsAdmin(searchTerm, statusFilter);
      setTickets(data || []);
    } catch (error) {
      console.error('Error fetching support tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchTickets();
    }, 400);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, statusFilter]);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await supportService.changeTicketStatusAdmin(id, newStatus);
      fetchTickets();
    } catch (error) {
      alert(error.message || 'Lỗi cập nhật trạng thái');
    }
  };

  const handleOpenReply = (ticket) => {
    setCurrentTicket(ticket);
    setReplyContent('');
    setReplyModalOpen(true);
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!replyContent.trim()) return;
    
    setReplyLoading(true);
    try {
      await supportService.replyToTicket(currentTicket.TicketId, replyContent);
      alert('Đã gửi phản hồi thành công và thông báo cho khách hàng!');
      setReplyModalOpen(false);
      fetchTickets();
    } catch (error) {
      alert(error.message || 'Lỗi gửi phản hồi');
    } finally {
      setReplyLoading(false);
    }
  };

  // Calculations for stats
  const totalTickets = tickets.length;
  const openTickets = tickets.filter(t => t.Status === 'Open').length;
  const inProgressTickets = tickets.filter(t => t.Status === 'InProgress').length;
  const resolvedTickets = tickets.filter(t => t.Status === 'Resolved' || t.Status === 'Closed').length;

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Open': 
        return <span className="admin-badge badge-danger">Chờ xử lý</span>;
      case 'InProgress': 
        return <span className="admin-badge badge-warning">Đang hỗ trợ</span>;
      case 'Resolved': 
        return <span className="admin-badge badge-success">Đã giải quyết</span>;
      case 'Closed': 
        return <span className="admin-badge badge-secondary">Đã đóng</span>;
      default: 
        return <span className="admin-badge badge-secondary">{status}</span>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Vừa xong';
    const date = new Date(dateString);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth()+1).toString().padStart(2, '0')}/${date.getFullYear()} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Hỗ trợ Khách hàng & Ticket</h1>
          <p className="admin-page-desc">Tiếp nhận khiếu nại, phản hồi thắc mắc và giải đáp yêu cầu hỗ trợ kỹ thuật từ người dùng.</p>
        </div>
        <button 
          className="admin-btn secondary" 
          onClick={fetchTickets}
          disabled={loading}
          title="Tải lại danh sách"
        >
          <RefreshCw size={15} className={loading ? 'admin-spin' : ''} /> Tải lại
        </button>
      </div>

      {/* KPI Stats Grid */}
      <div className="admin-stat-row">
        <div className="admin-stat-mini">
          <div className="stat-icon bg-blue-light">
            <HelpCircle size={22} className="text-blue" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{totalTickets}</div>
            <div className="stat-text">Tổng yêu cầu hỗ trợ</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-red">
            <AlertCircle size={22} className="text-red" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{openTickets}</div>
            <div className="stat-text">Yêu cầu mới cần xử lý</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-orange-light">
            <Clock size={22} className="text-orange" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{inProgressTickets}</div>
            <div className="stat-text">Đang trong tiến trình</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-green-light">
            <CheckCheck size={22} className="text-green" />
          </div>
          <div className="stat-content">
            <div className="stat-number">{resolvedTickets}</div>
            <div className="stat-text">Đã giải quyết xong</div>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="admin-card">
        <div className="admin-card-toolbar">
          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Tìm kiếm mã ticket, tên khách hàng, nội dung..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="admin-toolbar-actions">
            <select 
              className="admin-filter-select"
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">Tất cả trạng thái</option>
              <option value="Open">Chờ xử lý (Mới)</option>
              <option value="InProgress">Đang hỗ trợ</option>
              <option value="Resolved">Đã giải quyết</option>
              <option value="Closed">Đã đóng</option>
            </select>
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Mã Ticket</th>
                <th>Khách hàng</th>
                <th>Chủ đề & Nội dung</th>
                <th>Mức ưu tiên</th>
                <th>Trạng thái</th>
                <th>Thời gian</th>
                <th className="text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="admin-loading">Đang tải danh sách yêu cầu hỗ trợ...</td>
                </tr>
              ) : tickets.length === 0 ? (
                <tr>
                  <td colSpan="7" className="admin-empty-state">
                    <HelpCircle size={44} />
                    <h4>Không có ticket hỗ trợ nào</h4>
                    <p>Hiện không tìm thấy yêu cầu hỗ trợ nào phù hợp với bộ lọc hiện tại.</p>
                  </td>
                </tr>
              ) : (
                tickets.map(item => (
                  <tr key={item.TicketId}>
                    <td>
                      <span style={{ fontWeight: 700, color: 'var(--admin-accent)', fontFamily: 'monospace' }}>
                        #TK-{item.TicketId.toString().padStart(4, '0')}
                      </span>
                    </td>
                    <td>
                      <div className="table-user">
                        <div className="avatar-placeholder">
                          {(item.CustomerName || 'U').charAt(0).toUpperCase()}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontWeight: 600, color: 'var(--admin-text-primary)' }}>
                            {item.CustomerName || 'Khách vãng lai'}
                          </span>
                          <span style={{ fontSize: '11px', color: 'var(--admin-text-muted)' }}>
                            {item.CustomerEmail || 'Chưa có email'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ maxWidth: '320px' }}>
                        <div style={{ fontWeight: 600, fontSize: '13px', color: 'var(--admin-text-primary)', marginBottom: '3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.Subject}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--admin-text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.Description || item.Subject}
                        </div>
                      </div>
                    </td>
                    <td>
                      {item.Status === 'Open' ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#ef4444', fontWeight: 600, fontSize: '12px' }}>
                          <AlertCircle size={14} /> Khẩn cấp
                        </span>
                      ) : (
                        <span style={{ color: 'var(--admin-text-muted)', fontSize: '12px' }}>
                          Bình thường
                        </span>
                      )}
                    </td>
                    <td>{getStatusBadge(item.Status)}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--admin-text-muted)' }}>
                        <Calendar size={13} /> {formatDate(item.CreatedAt)}
                      </div>
                    </td>
                    <td className="text-right">
                      <div className="admin-actions">
                        {item.Status !== 'Closed' && (
                          <button 
                            className="admin-action-btn view" 
                            title="Phản hồi khách hàng" 
                            onClick={() => handleOpenReply(item)}
                          >
                            <MessageSquare size={15} />
                          </button>
                        )}
                        {item.Status === 'Open' && (
                          <button 
                            className="admin-action-btn edit" 
                            title="Đánh dấu đang xử lý" 
                            onClick={() => handleUpdateStatus(item.TicketId, 'InProgress')}
                          >
                            <Clock size={15} />
                          </button>
                        )}
                        {item.Status === 'InProgress' && (
                          <button 
                            className="admin-action-btn view" 
                            style={{ color: 'var(--admin-success)', background: 'var(--admin-success-light)' }}
                            title="Đánh dấu đã giải quyết" 
                            onClick={() => handleUpdateStatus(item.TicketId, 'Resolved')}
                          >
                            <CheckCircle size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reply Modal */}
      {replyModalOpen && currentTicket && (
        <div className="admin-modal-overlay" onClick={() => setReplyModalOpen(false)}>
          <div className="admin-modal-content" style={{ width: '560px' }} onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--admin-accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--admin-accent)' }}>
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>Phản hồi Ticket #TK-{currentTicket.TicketId}</h3>
                  <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)' }}>Người gửi: {currentTicket.CustomerName}</div>
                </div>
              </div>
              <button type="button" className="admin-modal-close" onClick={() => setReplyModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleReplySubmit}>
              <div className="admin-modal-body">
                {/* Original Question Card */}
                <div style={{ 
                  marginBottom: '20px', 
                  padding: '16px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '10px', 
                  border: '1px solid var(--admin-border)',
                  fontSize: '13px' 
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <strong style={{ color: 'var(--admin-text-primary)' }}>Nội dung yêu cầu từ khách:</strong>
                    <span style={{ fontSize: '11px', color: 'var(--admin-text-muted)' }}>{formatDate(currentTicket.CreatedAt)}</span>
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--admin-accent)', marginBottom: '4px' }}>
                    {currentTicket.Subject}
                  </div>
                  <div style={{ color: 'var(--admin-text-secondary)', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                    {currentTicket.Description || currentTicket.Subject}
                  </div>
                </div>
                
                <div className="admin-form-group">
                  <label>Nội dung câu trả lời hỗ trợ (Sẽ gửi trực tiếp qua Email & Thông báo)</label>
                  <textarea 
                    value={replyContent} 
                    onChange={(e) => setReplyContent(e.target.value)} 
                    className="admin-form-input" 
                    rows="6" 
                    required 
                    placeholder="Chào bạn, cảm ơn bạn đã liên hệ HomeMatch. Về vấn đề của bạn, chúng tôi xin hỗ trợ như sau..."
                  />
                </div>
              </div>
              
              <div className="admin-modal-footer">
                <button 
                  type="button" 
                  className="admin-btn secondary" 
                  onClick={() => setReplyModalOpen(false)} 
                  disabled={replyLoading}
                >
                  Hủy
                </button>
                <button 
                  type="submit" 
                  className="admin-btn primary" 
                  disabled={replyLoading}
                >
                  <Send size={15} /> {replyLoading ? 'Đang gửi...' : 'Gửi phản hồi & Đóng Ticket'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSupport;
