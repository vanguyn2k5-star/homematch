import React from 'react';
import { 
  Users, Home, ShoppingCart, DollarSign, 
  MessageSquare, Headphones, Bot, HardHat, FileText, 
  Download, Calendar, TrendingUp, MoreHorizontal
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { dashboardService } from '../../services/dashboardService';
import './AdminDashboard.css';
import './AdminDashboardTable.css';

import { useAppContext } from '../../context/AppContext';
const AdminDashboard = () => {
  const { user } = useAppContext();
  const [stats, setStats] = React.useState({ users: 0, properties: 0, orders: 0, revenue: 0 });
  const [activities, setActivities] = React.useState([]);
  const [reports, setReports] = React.useState({ lineData: [], pieData: [] });
  const [topProperties, setTopProperties] = React.useState([]);
  const [recentConsultations, setRecentConsultations] = React.useState([]);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const [data, advancedData] = await Promise.all([
          dashboardService.getDashboardStats(),
          dashboardService.getAdvancedReports()
        ]);
        setStats(data.stats);
        setActivities(data.activities);
        
        // Map lineData
        const lineDataRaw = advancedData.revenueData || [];
        const mappedLineData = lineDataRaw.map(item => ({
          name: item.DateStr.substring(0, 5), // e.g. '01/05'
          value: item.Revenue / 1000000 // Convert to millions for display
        }));
        
        // Map pieData
        const pieDataRaw = advancedData.orderStatusData || [];
        const statusConfig = {
          'Completed': { name: 'Hoàn thành', color: '#10B981' },
          'Paid': { name: 'Đã thanh toán', color: '#3B82F6' },
          'PendingPayment': { name: 'Chờ thanh toán', color: '#F59E0B' },
          'Cancelled': { name: 'Đã hủy', color: '#EF4444' }
        };
        
        const mappedPieData = pieDataRaw.map(item => {
          const config = statusConfig[item.Status] || { name: item.Status, color: '#94A3B8' };
          return {
            name: config.name,
            value: item.Count,
            color: config.color
          };
        });

        setTopProperties(advancedData.topProperties || []);
        setRecentConsultations(advancedData.recentConsultations || []);
        setReports({
          lineData: mappedLineData.length > 0 ? mappedLineData : [
            { name: 'N/A', value: 0 }
          ],
          pieData: mappedPieData.length > 0 ? mappedPieData : [
            { name: 'Chưa có đơn hàng', value: 1, color: '#e2e8f0' }
          ]
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  

  const handleExportReport = () => {
    try {
      const csvContent = [
        ['Báo Cáo Tổng Quan Hệ Thống HomeMatch'],
        ['Ngày xuất:', new Date().toLocaleString('vi-VN')],
        [],
        ['Chỉ Số Chính', 'Số Lượng'],
        ['Tổng người dùng', stats.users],
        ['Tổng bất động sản', stats.properties],
        ['Tổng lô đất', stats.lands || 0],
        ['Tổng thiết kế kiến trúc', stats.designs || 0],
        ['Tổng đơn hàng', stats.orders],
        ['Doanh thu (VNĐ)', stats.revenue],
        [],
        ['Tình Hình Hoạt Động (Yêu cầu/Hỗ trợ)', 'Tổng', 'Chưa xử lý/Hôm nay'],
        ['Yêu cầu tư vấn', stats.consultations, stats.consultationsPending],
        ['Yêu cầu hỗ trợ', stats.support, stats.supportPending],
        ['Sử dụng AI', stats.aiLogs, stats.aiLogsToday],
        ['Kiến trúc sư', stats.architects, stats.architectsRecent],
        ['Bài viết', stats.articles, stats.articlesPending]
      ].map(e => e.join(',')).join('\n');

      const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', 'Bao_Cao_HomeMatch_' + new Date().getTime() + '.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      alert('Đã xuất báo cáo thành công!');
    } catch (error) {
      console.error('Export failed:', error);
      alert('Có lỗi xảy ra khi xuất báo cáo.');
    }
  };

  const totalPieValue = reports.pieData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="dashboard-greeting">
          <h1 className="greeting-title"><span>👋</span> Chào mừng trở lại, {user?.FullName || 'Quản trị viên'}!</h1>
          <p className="greeting-subtitle">Hệ thống HomeMatch đang hoạt động ổn định. Dưới đây là tổng quan tình hình hoạt động trong 7 ngày qua.</p>
        </div>
        <div className="dashboard-actions">
          <div className="date-picker-btn">
            <Calendar size={16} />
            <span>7 ngày gần đây ({(() => {
              const now = new Date();
              const past = new Date();
              past.setDate(now.getDate() - 6);
              const fmt = d => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
              return `${fmt(past)} - ${fmt(now)}`;
            })()})</span>
          </div>
          <button className="export-btn" onClick={handleExportReport}>
            <Download size={16} /> Xuất báo cáo
          </button>
        </div>
      </div>


      <div className="stat-cards-grid row-4">
        <div className="stat-card">
          <div className="stat-icon-wrap bg-blue"><Users size={20} className="text-blue" /></div>
          <div className="stat-info">
            <span className="stat-label">Tổng người dùng</span>
            <h3 className="stat-value">{stats.users.toLocaleString('vi-VN')}</h3>
            <span className="stat-trend positive"><TrendingUp size={14} /> Cập nhật liên tục</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-wrap bg-green"><Home size={20} className="text-green" /></div>
          <div className="stat-info">
            <span className="stat-label">Tổng bất động sản</span>
            <h3 className="stat-value">{stats.properties.toLocaleString('vi-VN')}</h3>
            <span className="stat-trend positive"><TrendingUp size={14} /> Cập nhật liên tục</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-wrap bg-red"><ShoppingCart size={20} className="text-red" /></div>
          <div className="stat-info">
            <span className="stat-label">Tổng đơn hàng</span>
            <h3 className="stat-value">{stats.orders.toLocaleString('vi-VN')}</h3>
            <span className="stat-trend positive"><TrendingUp size={14} /> Cập nhật liên tục</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-wrap bg-emerald"><DollarSign size={20} className="text-emerald" /></div>
          <div className="stat-info">
            <span className="stat-label">Doanh thu</span>
            <h3 className="stat-value revenue-value">{stats.revenue.toLocaleString('vi-VN')}đ</h3>
            <span className="stat-trend positive"><TrendingUp size={14} /> Tổng doanh thu toàn bộ</span>
          </div>
        </div>
      </div>

      <div className="stat-cards-grid row-5 mt-4">
        <div className="stat-card small">
          <div className="stat-icon-wrap bg-blue"><MessageSquare size={16} className="text-blue" /></div>
          <div className="stat-info">
            <span className="stat-label">Yêu cầu tư vấn</span>
            <h3 className="stat-value">{stats.consultations || 0}</h3>
            <span className="stat-trend positive"><TrendingUp size={12} /> 9.2% so với kỳ trước</span>
            <div className="stat-meta text-orange">Chưa xử lý: <b>{stats.consultationsPending || 0}</b></div>
          </div>
        </div>
        <div className="stat-card small">
          <div className="stat-icon-wrap bg-indigo"><Headphones size={16} className="text-indigo" /></div>
          <div className="stat-info">
            <span className="stat-label">Yêu cầu hỗ trợ</span>
            <h3 className="stat-value">{stats.support || 0}</h3>
            <span className="stat-trend positive"><TrendingUp size={12} /> 6.8% so với kỳ trước</span>
            <div className="stat-meta text-orange">Chưa giải quyết: <b>{stats.supportPending || 0}</b></div>
          </div>
        </div>
        <div className="stat-card small">
          <div className="stat-icon-wrap bg-purple"><Bot size={16} className="text-purple" /></div>
          <div className="stat-info">
            <span className="stat-label">Sử dụng AI</span>
            <h3 className="stat-value">{stats.aiLogs || 0}</h3>
            <span className="stat-trend positive"><TrendingUp size={12} /> 28.5% so với kỳ trước</span>
            <div className="stat-meta">Hôm nay: <b>{stats.aiLogsToday || 0}</b></div>
          </div>
        </div>
        <div className="stat-card small">
          <div className="stat-icon-wrap bg-cyan"><HardHat size={16} className="text-cyan" /></div>
          <div className="stat-info">
            <span className="stat-label">Kiến trúc sư hoạt động</span>
            <h3 className="stat-value">{stats.architects || 0}</h3>
            <span className="stat-trend positive"><TrendingUp size={12} /> 4.1% so với kỳ trước</span>
            <div className="stat-meta">Hồ sơ mới: <b>{stats.architectsRecent || 0}</b></div>
          </div>
        </div>
        <div className="stat-card small">
          <div className="stat-icon-wrap bg-blue"><FileText size={16} className="text-blue" /></div>
          <div className="stat-info">
            <span className="stat-label">Bài viết đã xuất bản</span>
            <h3 className="stat-value">{stats.articles || 0}</h3>
            <span className="stat-trend positive"><TrendingUp size={12} /> 11.3% so với kỳ trước</span>
            <div className="stat-meta text-orange">Chờ duyệt: <b>{stats.articlesPending || 0}</b></div>
          </div>
        </div>
      </div>

      <div className="dashboard-charts mt-4">
        <div className="chart-card line-chart-card">
          <div className="chart-header">
            <h3>Doanh thu 7 ngày gần đây</h3>
            <div className="chart-legend">
              <span className="legend-item"><span className="dot bg-blue"></span> Doanh thu</span>
              <span className="legend-item"><span className="dot bg-light-blue"></span> Đơn hàng</span>
            </div>
          </div>
          <div className="chart-body">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={reports.lineData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dx={-10} tickFormatter={(val) => val + 'tr'} />
                <Tooltip formatter={(value) => [`${value} triệu VNĐ`, 'Doanh thu']} />
                <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={3} dot={{r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="chart-card pie-chart-card">
          <div className="chart-header">
            <h3>Tình trạng đơn hàng</h3>
          </div>
          <div className="chart-body pie-body">
            <div className="pie-container">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={reports.pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {reports.pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value, name) => [value, name]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pie-center-text">
                <span className="pie-total">{totalPieValue}</span>
                <span className="pie-label">Tổng đơn hàng</span>
              </div>
            </div>
            <div className="pie-legend-list">
              {reports.pieData.map((item, idx) => (
                <div key={idx} className="pie-legend-row">
                  <div className="legend-left">
                    <span className="dot" style={{backgroundColor: item.color}}></span>
                    <span className="legend-name">{item.name}</span>
                  </div>
                  <div className="legend-right">
                    <span className="legend-val">{item.value}</span>
                    <span className="legend-percent">({totalPieValue > 0 ? ((item.value / totalPieValue) * 100).toFixed(1) : 0}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="chart-card activity-card">
          <div className="chart-header">
            <h3>Hoạt động gần đây (Trực tiếp)</h3>
          </div>
          <div className="activity-list">
            {activities.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>Chưa có hoạt động mới.</p>
            ) : activities.map((act, index) => {
              let icon = <Users size={14} className="text-blue" />;
              let bgClass = "bg-blue-light";
              if (act.Type === 'ORDER') {
                icon = <ShoppingCart size={14} className="text-orange" />;
                bgClass = "bg-orange-light";
              } else if (act.Type === 'REVIEW') {
                icon = <MessageSquare size={14} className="text-green" />;
                bgClass = "bg-green-light";
              }
              
              const dateStr = new Date(act.Time).toLocaleString('vi-VN');
              
              return (
                <div className="activity-item" key={index}>
                  <div className={`activity-icon ${bgClass}`}>{icon}</div>
                  <div className="activity-content">
                    <p className="activity-text">{act.Title}</p>
                    <p className="activity-sub">{act.Subtitle}</p>
                  </div>
                  <span className="activity-time">{dateStr}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="dashboard-tables mt-4">
        <div className="chart-card flex-2">
          <div className="chart-header">
            <h3>Top bất động sản nổi bật</h3>
            <button className="btn-link">Xem tất cả</button>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Hình ảnh</th>
                <th>Thông tin</th>
                <th>Lượt xem</th>
                <th>Lượt yêu thích</th>
              </tr>
            </thead>
                                    <tbody>
              {recentConsultations.length > 0 ? recentConsultations.map((req, idx) => {
                let badgeClass = 'warning';
                let badgeText = 'Chưa xử lý';
                if (req.Status === 'Approved') { badgeClass = 'info'; badgeText = 'Đang xử lý'; }
                if (req.Status === 'Completed') { badgeClass = 'success'; badgeText = 'Đã xử lý'; }
                if (req.Status === 'Rejected') { badgeClass = 'danger'; badgeText = 'Từ chối'; }

                return (
                  <tr key={req.RequestId}>
                    <td>YC{req.RequestId?.toString().padStart(4, '0')}</td>
                    <td>
                      <div className="table-user">
                        <img 
                          src={req.AvatarUrl ? `http://localhost:5000${req.AvatarUrl}` : `https://ui-avatars.com/api/?name=${req.FullName}&background=random`} 
                          alt={req.FullName} 
                        /> 
                        {req.FullName}
                      </div>
                    </td>
                    <td>{req.Notes?.length > 40 ? req.Notes.substring(0, 40) + '...' : req.Notes || 'Tư vấn'}</td>
                    <td>{new Date(req.CreatedAt).toLocaleDateString('vi-VN')}</td>
                    <td><span className={`badge ${badgeClass}`}>{badgeText}</span></td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan="5" style={{textAlign:'center'}}>Chưa có yêu cầu tư vấn nào</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="chart-card flex-1">
          <div className="chart-header">
            <h3>Thông báo hệ thống</h3>
            <button className="btn-link">Xem tất cả</button>
          </div>
          <div className="activity-list">
             <div className="activity-item">
              <div className="activity-icon bg-red"><ShoppingCart size={14} className="text-red" /></div>
              <div className="activity-content">
                <p className="activity-text text-red">Có 5 đơn hàng cần xử lý thanh toán</p>
              </div>
              <span className="activity-time">5 phút trước</span>
            </div>
            <div className="activity-item">
              <div className="activity-icon bg-blue-light"><TrendingUp size={14} className="text-blue" /></div>
              <div className="activity-content">
                <p className="activity-text text-blue">Hệ thống sẽ bảo trì vào 02:00 - 04:00</p>
              </div>
              <span className="activity-time">15 phút trước</span>
            </div>
            <div className="activity-item">
              <div className="activity-icon bg-orange-light"><Headphones size={14} className="text-orange" /></div>
              <div className="activity-content">
                <p className="activity-text text-orange">Có 12 yêu cầu hỗ trợ chưa giải quyết</p>
              </div>
              <span className="activity-time">30 phút trước</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;




