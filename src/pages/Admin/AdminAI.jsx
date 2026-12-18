import React, { useState, useEffect } from 'react';
import { 
  Bot, Key, Settings, Activity, Save, RefreshCw, 
  CheckCircle2, Shield, MessageSquare, Clock, User 
} from 'lucide-react';
import { aiAdminService } from '../../services/aiAdminService';
import { settingService } from '../../services/settingService';
import './AdminUsers.css';

const AdminAI = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  const [config, setConfig] = useState({
    activeModel: 'ollama',
    ollamaEndpoint: 'http://127.0.0.1:11434',
    ollamaModel: 'llama3',
    openaiKey: '',
    geminiKey: '',
    maxTokensPerRequest: 2048,
    temperature: 0.7,
    valuationAI: 'openai',
    chatBotAI: 'ollama',
    designAI: 'gemini'
  });

  const [stats, setStats] = useState({
    totalRequests: 0,
    todayRequests: 0,
    ollamaStatus: { available: false, model: null },
    recentLogs: []
  });

  const fetchAIData = async () => {
    setLoading(true);
    try {
      const [aiData, settingsData] = await Promise.all([
        aiAdminService.getAiAdminStats().catch(() => ({ totalRequests: 0, todayRequests: 0, recentLogs: [] })),
        settingService.getSettings().catch(() => ({}))
      ]);

      if (aiData) {
        setStats({
          totalRequests: aiData.totalRequests || 0,
          todayRequests: aiData.todayRequests || 0,
          ollamaStatus: aiData.ollamaStatus || { available: false },
          recentLogs: aiData.recentLogs || []
        });
      }

      if (settingsData && Object.keys(settingsData).length > 0) {
        setConfig(prev => ({
          ...prev,
          ollamaEndpoint: settingsData.OllamaUrl || prev.ollamaEndpoint,
          openaiKey: settingsData.OpenAiKey || prev.openaiKey,
        }));
      }
    } catch (err) {
      console.warn('Error loading AI stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAIData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setSaveSuccess(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await settingService.updateSettings({
        OllamaUrl: config.ollamaEndpoint,
        OpenAiKey: config.openaiKey,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      alert(err.message || 'Lỗi khi lưu cấu hình');
    } finally {
      setSaving(false);
    }
  };

  const formatNumber = (num) => new Intl.NumberFormat('vi-VN').format(num || 0);

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="admin-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', color: '#64748b' }}>
          <RefreshCw size={32} className="animate-spin" />
          <p>Đang tải cấu hình AI và dữ liệu log từ SQL Server...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Cấu hình & Giám sát Trí tuệ Nhân tạo (AI)</h1>
          <p className="admin-page-desc">Quản lý mô hình ngôn ngữ lớn (LLM), API keys, kết nối Ollama và giám sát lịch sử hội thoại thực tế.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="admin-btn secondary" onClick={fetchAIData} title="Làm mới dữ liệu">
            <RefreshCw size={15} /> Làm mới
          </button>
          <button className="admin-btn primary" onClick={handleSave} disabled={saving}>
            {saving ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? 'Đang lưu...' : 'Lưu cấu hình'}
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div style={{ background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0', padding: '12px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
          <CheckCircle2 size={18} />
          <span>Cấu hình AI đã được lưu thành công vào cơ sở dữ liệu hệ thống!</span>
        </div>
      )}

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        <div className="admin-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
            <Activity size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>Tổng lượt hỏi đáp AI</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#0f172a' }}>{formatNumber(stats.totalRequests)}</div>
          </div>
        </div>

        <div className="admin-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
            <Clock size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>Lượt hỏi đáp hôm nay</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#059669' }}>+{formatNumber(stats.todayRequests)}</div>
          </div>
        </div>

        <div className="admin-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: stats.ollamaStatus?.available ? '#ecfdf5' : '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: stats.ollamaStatus?.available ? '#10b981' : '#f59e0b' }}>
            <Bot size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>Trạng thái Ollama Server</div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: stats.ollamaStatus?.available ? '#059669' : '#d97706' }}>
              {stats.ollamaStatus?.available ? 'Đang hoạt động (Online)' : 'Chưa bật Local Ollama'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Settings Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Models */}
          <div className="admin-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bot size={18} color="#3b82f6" />
              <h3 style={{ margin: 0, fontSize: '15px' }}>Chọn Nhà Cung Cấp & Mô hình LLM Mặc định</h3>
            </div>
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Mô hình AI điều hành</label>
                <select name="activeModel" value={config.activeModel} onChange={handleChange} style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '13px' }}>
                  <option value="ollama">Ollama Local (Tự host trên server, miễn phí 100%)</option>
                  <option value="openai">OpenAI (GPT-4o, GPT-3.5 Turbo)</option>
                  <option value="gemini">Google Gemini (Gemini 1.5 Pro/Flash)</option>
                </select>
              </div>

              {config.activeModel === 'ollama' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', background: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px dashed #cbd5e1' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>Ollama Endpoint URL</label>
                    <input type="text" name="ollamaEndpoint" value={config.ollamaEndpoint} onChange={handleChange} style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '13px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>Mô hình Ollama</label>
                    <input type="text" name="ollamaModel" value={config.ollamaModel} onChange={handleChange} style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '13px' }} placeholder="VD: llama3, mistral..." />
                  </div>
                </div>
              )}

              {config.activeModel === 'openai' && (
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px dashed #cbd5e1' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>OpenAI API Key</label>
                  <input type="password" name="openaiKey" value={config.openaiKey} onChange={handleChange} style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '13px' }} placeholder="sk-..." />
                </div>
              )}

              {config.activeModel === 'gemini' && (
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px dashed #cbd5e1' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '6px' }}>Google Gemini API Key</label>
                  <input type="password" name="geminiKey" value={config.geminiKey} onChange={handleChange} style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '13px' }} placeholder="AIzaSy..." />
                </div>
              )}
            </div>
          </div>

          {/* Parameters */}
          <div className="admin-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Settings size={18} color="#3b82f6" />
              <h3 style={{ margin: 0, fontSize: '15px' }}>Thông số Kỹ thuật (Parameters)</h3>
            </div>
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>
                  <span>Giới hạn Token mỗi phản hồi (Max Tokens)</span>
                  <span style={{ fontWeight: 600, color: '#3b82f6' }}>{config.maxTokensPerRequest}</span>
                </label>
                <input 
                  type="range" 
                  name="maxTokensPerRequest" 
                  min="256" max="8192" step="256"
                  value={config.maxTokensPerRequest} 
                  onChange={handleChange} 
                  style={{ width: '100%', cursor: 'pointer' }} 
                />
              </div>

              <div>
                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>
                  <span>Độ sáng tạo của AI (Temperature)</span>
                  <span style={{ fontWeight: 600, color: '#3b82f6' }}>{config.temperature}</span>
                </label>
                <input 
                  type="range" 
                  name="temperature" 
                  min="0.0" max="2.0" step="0.1"
                  value={config.temperature} 
                  onChange={handleChange} 
                  style={{ width: '100%', cursor: 'pointer' }} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Status */}
        <div className="admin-card" style={{ padding: '20px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '15px' }}>Trạng thái Dịch vụ AI</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 500 }}>Backend Server</span>
              <span style={{ fontSize: '12px', color: '#10b981', background: '#d1fae5', padding: '2px 8px', borderRadius: '12px' }}>Online</span>
            </div>
            
            <div style={{ padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 500 }}>Ollama Local</span>
              <span style={{ fontSize: '12px', color: stats.ollamaStatus?.available ? '#10b981' : '#f59e0b', background: stats.ollamaStatus?.available ? '#d1fae5' : '#fef3c7', padding: '2px 8px', borderRadius: '12px' }}>
                {stats.ollamaStatus?.available ? 'Đang chạy' : 'Offline'}
              </span>
            </div>

            <div style={{ padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: 500 }}>OpenAI API</span>
              <span style={{ fontSize: '12px', color: config.openaiKey ? '#10b981' : '#94a3b8' }}>
                {config.openaiKey ? 'Đã cấu hình' : 'Chưa cấu hình key'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Real AILogs from Database */}
      <div className="admin-card">
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquare size={18} color="#3b82f6" />
            <h3 style={{ margin: 0, fontSize: '15px' }}>Nhật ký Hội thoại AI Thực tế (AILogs từ SQL Server)</h3>
          </div>
          <span style={{ fontSize: '12px', color: '#64748b' }}>Hiển thị {stats.recentLogs.length} tương tác gần nhất</span>
        </div>

        <div className="admin-table-container">
          <table className="admin-table full-width">
            <thead>
              <tr>
                <th style={{ width: '70px' }}>Mã Log</th>
                <th>Người dùng</th>
                <th>Câu hỏi / Yêu cầu (Prompt)</th>
                <th>Phản hồi của AI (Response)</th>
                <th>Thời gian</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentLogs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-8" style={{ color: '#64748b' }}>
                    Chưa có nhật ký hỏi đáp AI nào trong cơ sở dữ liệu.
                  </td>
                </tr>
              ) : (
                stats.recentLogs.map(log => (
                  <tr key={log.LogId}>
                    <td className="font-semibold text-blue-600">#{log.LogId}</td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: 600 }}>{log.UserName || 'Khách vãng lai'}</span>
                        <span style={{ fontSize: '11px', color: '#94a3b8' }}>{log.UserEmail || '—'}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ maxWidth: '280px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#0f172a', fontWeight: 500 }}>
                        {log.Prompt}
                      </div>
                    </td>
                    <td>
                      <div style={{ maxWidth: '350px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#64748b' }}>
                        {log.Response}
                      </div>
                    </td>
                    <td style={{ fontSize: '12px', color: '#64748b' }}>{formatDate(log.CreatedAt)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAI;
