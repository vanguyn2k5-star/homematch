import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { Download, TrendingUp } from 'lucide-react';
import { dashboardService } from '../../services/dashboardService';
import './AdminUsers.css'; // Reuse existing styles

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const AdminReports = () => {
  const [reportsData, setReportsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const data = await dashboardService.getAdvancedReports();
        setReportsData(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Đang tải báo cáo phân tích...</div>;
  if (!reportsData) return <div style={{ padding: '40px', textAlign: 'center' }}>Không tải được dữ liệu báo cáo.</div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Báo cáo Phân tích Doanh nghiệp</h1>
          <p className="admin-page-desc">Tổng hợp và phân tích dữ liệu chuyên sâu để đưa ra quyết định kinh doanh (BI).</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="admin-btn primary" onClick={() => window.print()} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Download size={16} /> Xuất PDF/Excel
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
        {/* Doanh thu 7 ngày */}
        <div className="admin-card" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={20} className="text-blue" />
            Doanh thu 7 ngày qua
          </h3>
          <div style={{ height: '300px' }}>
            {reportsData.revenueData.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#64748b', marginTop: '100px' }}>Chưa có dữ liệu doanh thu hoàn tất.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reportsData.revenueData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="DateStr" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => val >= 1000000 ? (val / 1000000) + 'Tr' : val} />
                  <RechartsTooltip formatter={(value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)} />
                  <Bar dataKey="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Trạng thái đơn hàng */}
        <div className="admin-card" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '18px' }}>Tỷ trọng Trạng thái Đơn hàng</h3>
          <div style={{ height: '300px' }}>
             {reportsData.orderStatusData.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#64748b', marginTop: '100px' }}>Chưa có đơn hàng nào.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={reportsData.orderStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={2}
                    dataKey="Count"
                    nameKey="Status"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {reportsData.orderStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Phân bổ người dùng */}
        <div className="admin-card" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '18px' }}>Phân bổ Vai trò Người dùng</h3>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportsData.userRoleData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} />
                <YAxis dataKey="Role" type="category" axisLine={false} tickLine={false} width={100} />
                <RechartsTooltip />
                <Bar dataKey="Count" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Báo cáo dạng bảng Tóm tắt */}
        <div className="admin-card" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '18px' }}>Báo cáo Tổng hợp (KPI)</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ padding: '15px', background: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #3b82f6' }}>
              <span style={{ display: 'block', fontSize: '14px', color: '#64748b' }}>Tỷ lệ đơn hàng thành công (Hoàn tất)</span>
              <strong style={{ fontSize: '24px', color: '#0f172a' }}>
                {reportsData.orderStatusData.reduce((acc, curr) => acc + curr.Count, 0) > 0 
                  ? ((reportsData.orderStatusData.find(s => s.Status === 'Completed')?.Count || 0) / reportsData.orderStatusData.reduce((acc, curr) => acc + curr.Count, 0) * 100).toFixed(1) + '%'
                  : '0%'}
              </strong>
            </div>
            
            <div style={{ padding: '15px', background: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
              <span style={{ display: 'block', fontSize: '14px', color: '#64748b' }}>Tỷ lệ Kiến trúc sư trên tổng User</span>
              <strong style={{ fontSize: '24px', color: '#0f172a' }}>
                {reportsData.userRoleData.reduce((acc, curr) => acc + curr.Count, 0) > 0 
                  ? ((reportsData.userRoleData.find(s => s.Role === 'Architect')?.Count || 0) / reportsData.userRoleData.reduce((acc, curr) => acc + curr.Count, 0) * 100).toFixed(1) + '%'
                  : '0%'}
              </strong>
            </div>
            
            <div style={{ padding: '15px', background: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #f59e0b' }}>
              <span style={{ display: 'block', fontSize: '14px', color: '#64748b' }}>Trạng thái hệ thống</span>
              <strong style={{ fontSize: '24px', color: '#10b981' }}>Hoạt động ổn định</strong>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminReports;
