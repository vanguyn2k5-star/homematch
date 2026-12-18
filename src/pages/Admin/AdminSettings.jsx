import React, { useState, useEffect } from 'react';
import { 
  Save, Globe, Building, ShieldCheck, Mail, Server, 
  CheckCircle2, AlertTriangle, Cpu, Shield, RefreshCw 
} from 'lucide-react';
import { settingService } from '../../services/settingService';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [settings, setSettings] = useState({
    SystemName: 'HomeMatch - Nền tảng Bất động sản & Kiến trúc AI',
    SupportEmail: 'support@homematch.vn',
    SeoDescription: 'HomeMatch - Nền tảng kết nối tìm mua nhà đất, biệt thự, căn hộ và tư vấn thiết kế kiến trúc thông minh ứng dụng trí tuệ nhân tạo.',
    MaintenanceMode: 'false',
    CompanyName: 'Công ty Cổ phần Công nghệ Bất Động Sản HomeMatch',
    CompanyAddress: 'Tầng 12, Tòa nhà Innovation, Cầu Giấy, Hà Nội',
    TaxCode: '0109887766',
    Hotline: '1900 6868',
    Require2FA: 'false',
    SessionTimeout: '60',
    SmtpServer: 'smtp.gmail.com',
    SmtpPort: '587',
    SmtpUser: 'noreply@homematch.vn',
    SmtpPassword: '',
    GoogleMapsApiKey: '',
    OllamaUrl: 'http://localhost:11434',
    OpenAiKey: ''
  });

  const loadSettings = async () => {
    setLoading(true);
    try {
      const data = await settingService.getSettings();
      if (data && Object.keys(data).length > 0) {
        setSettings(prev => ({ ...prev, ...data }));
      }
    } catch (err) {
      console.error('Error loading settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setSaveSuccess(false);
  };

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    try {
      await settingService.updateSettings(settings);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      alert(err.message || 'Không thể lưu cài đặt');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'general', icon: Globe, label: 'Cài đặt chung', desc: 'Tên hệ thống, SEO và chế độ bảo trì' },
    { id: 'company', icon: Building, label: 'Thông tin công ty', desc: 'Pháp nhân, địa chỉ, mã số thuế và hotline' },
    { id: 'security', icon: ShieldCheck, label: 'Bảo mật', desc: 'Xác thực 2 bước (2FA) và thời gian phiên' },
    { id: 'email', icon: Mail, label: 'Cấu hình Email (SMTP)', desc: 'Máy chủ gửi mail tự động cho người dùng' },
    { id: 'api', icon: Server, label: 'Kết nối API & AI', desc: 'Google Maps, OpenAI & Ollama LLM nội bộ' },
  ];

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Cài đặt Hệ thống</h1>
          <p className="admin-page-desc">Cấu hình thông tin cơ bản, bảo mật, dịch vụ email và kết nối AI cho toàn bộ nền tảng HomeMatch.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button 
            type="button" 
            className="admin-btn secondary" 
            onClick={loadSettings} 
            disabled={loading || saving}
            title="Tải lại từ SQL Server"
          >
            <RefreshCw size={15} className={loading ? 'admin-spin' : ''} /> Tải lại
          </button>
          <button 
            type="button" 
            className="admin-btn primary" 
            onClick={handleSave} 
            disabled={saving || loading}
          >
            <Save size={16} /> {saving ? 'Đang lưu...' : 'Lưu tất cả thay đổi'}
          </button>
        </div>
      </div>

      {/* Success Alert Banner */}
      {saveSuccess && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 20px',
          background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
          border: '1px solid #a7f3d0',
          borderRadius: '12px',
          color: '#065f46',
          fontSize: '14px',
          fontWeight: 500,
          boxShadow: '0 2px 6px rgba(16, 185, 129, 0.1)',
          animation: 'adminPageFadeIn 0.3s ease-out'
        }}>
          <CheckCircle2 size={20} color="#10b981" />
          <span>Đã lưu toàn bộ cấu hình hệ thống lên cơ sở dữ liệu SQL Server thành công!</span>
        </div>
      )}

      {/* Quick Overview Stat Cards */}
      <div className="admin-stat-row">
        <div className="admin-stat-mini">
          <div className="stat-icon bg-blue-light">
            <Globe size={22} className="text-blue" />
          </div>
          <div className="stat-content">
            <div className="stat-number">
              {settings.MaintenanceMode === 'true' ? 'Bảo trì' : 'Hoạt động'}
            </div>
            <div className="stat-text">Trạng thái website công khai</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-green-light">
            <Shield size={22} className="text-green" />
          </div>
          <div className="stat-content">
            <div className="stat-number">
              {settings.Require2FA === 'true' ? 'Bắt buộc' : 'Tùy chọn'}
            </div>
            <div className="stat-text">Xác thực 2 lớp Admin (2FA)</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-indigo">
            <Mail size={22} className="text-indigo" />
          </div>
          <div className="stat-content">
            <div className="stat-number">
              {settings.SmtpServer ? 'Đã thiết lập' : 'Chưa cấu hình'}
            </div>
            <div className="stat-text">Cổng gửi Email tự động</div>
          </div>
        </div>

        <div className="admin-stat-mini">
          <div className="stat-icon bg-purple">
            <Cpu size={22} className="text-purple" />
          </div>
          <div className="stat-content">
            <div className="stat-number">
              {settings.OllamaUrl ? 'Ollama AI' : 'Mặc định'}
            </div>
            <div className="stat-text">Động cơ tư vấn AI</div>
          </div>
        </div>
      </div>

      {/* Main Settings Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '24px', alignItems: 'flex-start' }}>
        
        {/* Left Navigation Menu */}
        <div className="admin-card" style={{ padding: '12px' }}>
          <div style={{ padding: '8px 12px 14px 12px', borderBottom: '1px solid var(--admin-border)', marginBottom: '8px' }}>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 700, color: 'var(--admin-text-muted)' }}>
              Danh mục cấu hình
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: 'none',
                    textAlign: 'left',
                    width: '100%',
                    background: isActive ? 'linear-gradient(135deg, #eff6ff, #dbeafe)' : 'transparent',
                    color: isActive ? 'var(--admin-accent-hover)' : 'var(--admin-text-secondary)',
                    fontWeight: isActive ? 600 : 500,
                    cursor: 'pointer',
                    transition: 'var(--admin-transition)',
                    borderLeft: isActive ? '3px solid var(--admin-accent)' : '3px solid transparent'
                  }}
                >
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isActive ? 'white' : 'var(--admin-border-light)',
                    color: isActive ? 'var(--admin-accent)' : 'var(--admin-text-muted)',
                    boxShadow: isActive ? '0 2px 4px rgba(59,130,246,0.15)' : 'none',
                    flexShrink: 0
                  }}>
                    <Icon size={16} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '13px', lineHeight: 1.3 }}>{tab.label}</div>
                    <div style={{ fontSize: '11px', color: 'var(--admin-text-muted)', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {tab.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Form Card */}
        <div className="admin-card" style={{ padding: '28px' }}>
          {loading ? (
            <div className="admin-loading">Đang tải thông tin cấu hình từ cơ sở dữ liệu...</div>
          ) : (
            <form onSubmit={handleSave}>
              {/* Tab: General */}
              {activeTab === 'general' && (
                <div>
                  <div style={{ marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--admin-border)' }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 700, color: 'var(--admin-text-primary)' }}>
                      Cài đặt chung hệ thống
                    </h3>
                    <p style={{ margin: 0, fontSize: '13px', color: 'var(--admin-text-muted)' }}>
                      Tên thương hiệu, thông tin liên hệ mặc định và các chỉ số SEO cơ bản.
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="admin-form-group">
                      <label>Tên hệ thống / Thương hiệu</label>
                      <input 
                        type="text" 
                        className="admin-form-input" 
                        value={settings.SystemName || ''} 
                        onChange={e => handleChange('SystemName', e.target.value)} 
                        placeholder="HomeMatch Real Estate"
                        required 
                      />
                    </div>

                    <div className="admin-form-group">
                      <label>Email hỗ trợ khách hàng</label>
                      <input 
                        type="email" 
                        className="admin-form-input" 
                        value={settings.SupportEmail || ''} 
                        onChange={e => handleChange('SupportEmail', e.target.value)} 
                        placeholder="support@homematch.vn"
                        required 
                      />
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label>Mô tả SEO trang chủ (Meta Description)</label>
                    <textarea 
                      className="admin-form-input" 
                      rows="3" 
                      value={settings.SeoDescription || ''} 
                      onChange={e => handleChange('SeoDescription', e.target.value)} 
                      placeholder="Mô tả tóm tắt website hiển thị trên kết quả tìm kiếm Google..."
                    />
                    <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)', marginTop: '6px' }}>
                      Độ dài khuyến nghị từ 120 đến 160 ký tự. Hiện tại: {(settings.SeoDescription || '').length} ký tự.
                    </div>
                  </div>

                  <div style={{
                    marginTop: '28px',
                    padding: '20px',
                    borderRadius: 'var(--admin-radius)',
                    background: settings.MaintenanceMode === 'true' ? '#fff7ed' : '#f8fafc',
                    border: `1.5px solid ${settings.MaintenanceMode === 'true' ? '#fed7aa' : 'var(--admin-border)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '20px'
                  }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <AlertTriangle size={18} color={settings.MaintenanceMode === 'true' ? '#f97316' : '#64748b'} />
                        <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: 'var(--admin-text-primary)' }}>
                          Chế độ bảo trì hệ thống (Maintenance Mode)
                        </h4>
                      </div>
                      <p style={{ margin: 0, fontSize: '13px', color: 'var(--admin-text-secondary)' }}>
                        Khi kích hoạt, chỉ có tài khoản Quản trị viên (Admin) mới có thể truy cập được website. Khách hàng sẽ thấy trang thông báo bảo trì.
                      </p>
                    </div>

                    <div 
                      className={`admin-toggle ${settings.MaintenanceMode === 'true' ? 'active' : 'inactive'}`}
                      onClick={() => handleChange('MaintenanceMode', settings.MaintenanceMode === 'true' ? 'false' : 'true')}
                      title="Bấm để bật/tắt chế độ bảo trì"
                    >
                      <div className="toggle-dot" />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Company */}
              {activeTab === 'company' && (
                <div>
                  <div style={{ marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--admin-border)' }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 700, color: 'var(--admin-text-primary)' }}>
                      Thông tin doanh nghiệp & Pháp nhân
                    </h3>
                    <p style={{ margin: 0, fontSize: '13px', color: 'var(--admin-text-muted)' }}>
                      Xuất hiện ở phần Footer trang chủ, hợp đồng điện tử và hóa đơn thanh toán.
                    </p>
                  </div>

                  <div className="admin-form-group">
                    <label>Tên doanh nghiệp chính thức</label>
                    <input 
                      type="text" 
                      className="admin-form-input" 
                      value={settings.CompanyName || ''} 
                      onChange={e => handleChange('CompanyName', e.target.value)} 
                      placeholder="Công ty Cổ phần..."
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Địa chỉ trụ sở chính</label>
                    <input 
                      type="text" 
                      className="admin-form-input" 
                      value={settings.CompanyAddress || ''} 
                      onChange={e => handleChange('CompanyAddress', e.target.value)} 
                      placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành..."
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="admin-form-group">
                      <label>Mã số thuế doanh nghiệp</label>
                      <input 
                        type="text" 
                        className="admin-form-input" 
                        value={settings.TaxCode || ''} 
                        onChange={e => handleChange('TaxCode', e.target.value)} 
                        placeholder="VD: 0101234567"
                      />
                    </div>

                    <div className="admin-form-group">
                      <label>Tổng đài Hotline hỗ trợ</label>
                      <input 
                        type="text" 
                        className="admin-form-input" 
                        value={settings.Hotline || ''} 
                        onChange={e => handleChange('Hotline', e.target.value)} 
                        placeholder="VD: 1900 6868"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Security */}
              {activeTab === 'security' && (
                <div>
                  <div style={{ marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--admin-border)' }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 700, color: 'var(--admin-text-primary)' }}>
                      Thiết lập bảo mật & Phiên làm việc
                    </h3>
                    <p style={{ margin: 0, fontSize: '13px', color: 'var(--admin-text-muted)' }}>
                      Kiểm soát an toàn thông tin đăng nhập và cơ chế bảo vệ tài khoản quản trị.
                    </p>
                  </div>

                  <div style={{
                    padding: '20px',
                    borderRadius: 'var(--admin-radius)',
                    background: '#f8fafc',
                    border: '1px solid var(--admin-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '20px',
                    marginBottom: '24px'
                  }}>
                    <div>
                      <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: 600, color: 'var(--admin-text-primary)' }}>
                        Bắt buộc xác thực 2 bước (2FA)
                      </h4>
                      <p style={{ margin: 0, fontSize: '13px', color: 'var(--admin-text-secondary)' }}>
                        Yêu cầu mã OTP gửi qua Email hoặc ứng dụng Google Authenticator đối với tất cả tài khoản cấp Quản trị (Admin / Manager).
                      </p>
                    </div>

                    <div 
                      className={`admin-toggle ${settings.Require2FA === 'true' ? 'active' : 'inactive'}`}
                      onClick={() => handleChange('Require2FA', settings.Require2FA === 'true' ? 'false' : 'true')}
                      title="Bấm để bật/tắt 2FA"
                    >
                      <div className="toggle-dot" />
                    </div>
                  </div>

                  <div className="admin-form-group" style={{ maxWidth: '320px' }}>
                    <label>Thời gian tự động đăng xuất khi nhàn rỗi (Phút)</label>
                    <input 
                      type="number" 
                      min="10" 
                      max="1440" 
                      className="admin-form-input" 
                      value={settings.SessionTimeout || '60'} 
                      onChange={e => handleChange('SessionTimeout', e.target.value)} 
                    />
                    <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)', marginTop: '6px' }}>
                      Hệ thống sẽ hủy phiên nếu không có thao tác sau khoảng thời gian này.
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Email */}
              {activeTab === 'email' && (
                <div>
                  <div style={{ marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--admin-border)' }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 700, color: 'var(--admin-text-primary)' }}>
                      Cấu hình gửi Email (SMTP Server)
                    </h3>
                    <p style={{ margin: 0, fontSize: '13px', color: 'var(--admin-text-muted)' }}>
                      Sử dụng để gửi thông báo xác nhận đơn hàng, đặt cọc bản vẽ, và đặt lại mật khẩu người dùng.
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                    <div className="admin-form-group">
                      <label>Địa chỉ Máy chủ SMTP (Host)</label>
                      <input 
                        type="text" 
                        className="admin-form-input" 
                        value={settings.SmtpServer || ''} 
                        onChange={e => handleChange('SmtpServer', e.target.value)} 
                        placeholder="VD: smtp.gmail.com hoặc smtp-relay.brevo.com" 
                      />
                    </div>

                    <div className="admin-form-group">
                      <label>Cổng kết nối (Port)</label>
                      <input 
                        type="text" 
                        className="admin-form-input" 
                        value={settings.SmtpPort || ''} 
                        onChange={e => handleChange('SmtpPort', e.target.value)} 
                        placeholder="587 hoặc 465" 
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div className="admin-form-group">
                      <label>Tài khoản / Email đăng nhập SMTP</label>
                      <input 
                        type="text" 
                        className="admin-form-input" 
                        value={settings.SmtpUser || ''} 
                        onChange={e => handleChange('SmtpUser', e.target.value)} 
                        placeholder="noreply@homematch.vn" 
                      />
                    </div>

                    <div className="admin-form-group">
                      <label>Mật khẩu ứng dụng SMTP (App Password)</label>
                      <input 
                        type="password" 
                        className="admin-form-input" 
                        value={settings.SmtpPassword || ''} 
                        onChange={e => handleChange('SmtpPassword', e.target.value)} 
                        placeholder="••••••••••••••••" 
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: API & AI */}
              {activeTab === 'api' && (
                <div>
                  <div style={{ marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--admin-border)' }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', fontWeight: 700, color: 'var(--admin-text-primary)' }}>
                      Tích hợp API Bên thứ ba & Trí tuệ nhân tạo (AI)
                    </h3>
                    <p style={{ margin: 0, fontSize: '13px', color: 'var(--admin-text-muted)' }}>
                      Kết nối Google Maps cho định vị địa lý và mô hình ngôn ngữ lớn (LLM) cho trợ lý kiến trúc AI.
                    </p>
                  </div>

                  <div className="admin-form-group">
                    <label>Google Maps Platform API Key</label>
                    <input 
                      type="text" 
                      className="admin-form-input" 
                      value={settings.GoogleMapsApiKey || ''} 
                      onChange={e => handleChange('GoogleMapsApiKey', e.target.value)} 
                      placeholder="AIzaSyBxxxx..." 
                    />
                    <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)', marginTop: '6px' }}>
                      Kích hoạt Geocoding API & Maps JavaScript API để hiển thị tọa độ bản đồ nhà đất.
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label>Ollama Server Endpoint (Local AI Node)</label>
                    <input 
                      type="text" 
                      className="admin-form-input" 
                      value={settings.OllamaUrl || ''} 
                      onChange={e => handleChange('OllamaUrl', e.target.value)} 
                      placeholder="http://localhost:11434" 
                    />
                    <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)', marginTop: '6px' }}>
                      Máy chủ chạy mô hình mã nguồn mở nội bộ (Llama 3 / Mistral / Qwen) phục vụ dự đoán và đề xuất nhà.
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label>OpenAI API Key (Động cơ dự phòng đám mây)</label>
                    <input 
                      type="password" 
                      className="admin-form-input" 
                      value={settings.OpenAiKey || ''} 
                      onChange={e => handleChange('OpenAiKey', e.target.value)} 
                      placeholder="sk-proj-xxxxxxxxxxxx" 
                    />
                    <div style={{ fontSize: '12px', color: 'var(--admin-text-muted)', marginTop: '6px' }}>
                      Dùng khi hệ thống máy chủ Ollama nội bộ quá tải hoặc cần phản hồi nâng cao GPT-4o.
                    </div>
                  </div>
                </div>
              )}

              {/* Form Bottom Save Actions */}
              <div style={{
                marginTop: '32px',
                paddingTop: '20px',
                borderTop: '1px solid var(--admin-border)',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '12px'
              }}>
                <button 
                  type="button" 
                  className="admin-btn secondary" 
                  onClick={loadSettings}
                  disabled={saving || loading}
                >
                  Khôi phục
                </button>
                <button 
                  type="submit" 
                  className="admin-btn primary" 
                  disabled={saving || loading}
                >
                  <Save size={16} /> {saving ? 'Đang lưu vào SQL...' : 'Lưu cấu hình'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
