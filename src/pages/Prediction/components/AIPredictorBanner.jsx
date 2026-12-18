import React from 'react';
import { BrainCircuit, ArrowRight, FileSearch, Network, MailOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AIPredictorBanner = () => {
  const navigate = useNavigate();

  return (
    <div style={{ marginTop: '-48px', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <div className="ai-predictor-banner" style={{ background: '#0F172A', borderRadius: '16px', padding: '32px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
          {/* Left Section */}
          <div className="ai-banner-left" style={{ display: 'flex', alignItems: 'center', gap: '32px', flex: 1 }}>
            <div className="ai-icon-large" style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(217, 119, 6, 0.15) 0%, rgba(217, 119, 6, 0.02) 70%, transparent 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', width: '90px', height: '90px', borderRadius: '50%', border: '1px dashed rgba(217, 119, 6, 0.3)' }}></div>
              <BrainCircuit size={56} color="#F59E0B" strokeWidth={1.5} />
              <span style={{ position: 'absolute', color: '#F59E0B', fontSize: '16px', fontWeight: '800', marginTop: '6px' }}>AI</span>
            </div>
            
            <div className="ai-banner-text" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 700, margin: 0, color: '#F8FAFC' }}>AI Home Predictor</h2>
              <p style={{ fontSize: '14px', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>
                Nhận phân tích chi tiết và dự đoán cá nhân hóa<br/>
                Dựa trên nhu cầu và ngân sách của bạn
              </p>
              <button 
                className="btn-ai-predict" 
                style={{ background: 'linear-gradient(90deg, #D97706 0%, #F59E0B 100%)', color: '#fff', border: 'none', borderRadius: '8px', padding: '10px 24px', fontSize: '14px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer', width: 'fit-content', marginTop: '12px' }} 
                onClick={(e) => { 
                  e.preventDefault(); 
                  e.currentTarget.style.transform = 'scale(0.95)'; 
                  setTimeout(() => {
                    e.currentTarget.style.transform = '';
                    navigate('/ai-home-advisor');
                  }, 150); 
                }}
              >
                Phân tích cá nhân hóa <ArrowRight size={16} />
              </button>
            </div>
          </div>
          
          {/* Right Section - Steps */}
          <div className="ai-banner-right" style={{ display: 'flex', alignItems: 'flex-start', gap: '40px' }}>
            {/* Step 1 */}
            <div className="ai-step" style={{ display: 'flex', gap: '16px', width: '220px' }}>
              <div className="step-icon" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <FileSearch size={24} color="#F59E0B" strokeWidth={1.5} />
              </div>
              <div className="step-info" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#F8FAFC', margin: 0 }}>1. Nhập thông tin</h4>
                <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0, lineHeight: 1.4 }}>Cung cấp nhu cầu, ngân sách và khu vực quan tâm</p>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="ai-step" style={{ display: 'flex', gap: '16px', width: '220px' }}>
              <div className="step-icon" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <Network size={24} color="#F59E0B" strokeWidth={1.5} />
              </div>
              <div className="step-info" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#F8FAFC', margin: 0 }}>2. AI phân tích</h4>
                <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0, lineHeight: 1.4 }}>AI xử lý dữ liệu và dự đoán xu hướng thị trường</p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="ai-step" style={{ display: 'flex', gap: '16px', width: '220px' }}>
              <div className="step-icon" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <MailOpen size={24} color="#F59E0B" strokeWidth={1.5} />
              </div>
              <div className="step-info" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#F8FAFC', margin: 0 }}>3. Nhận kết quả</h4>
                <p style={{ fontSize: '12px', color: '#94A3B8', margin: 0, lineHeight: 1.4 }}>Nhận báo cáo chi tiết và gợi ý phù hợp nhất</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="prediction-trust-badges">
        <div className="container">
          <div className="badges-list">
            <div className="badge-item">
              <div className="badge-icon"><img src="https://cdn-icons-png.flaticon.com/512/1907/1907150.png" width="24" alt="" /></div>
              <div className="badge-text">
                <h5>Dữ liệu chính xác</h5>
                <p>Cập nhật liên tục từ nguồn tin cậy</p>
              </div>
            </div>
            <div className="badge-item">
              <div className="badge-icon"><img src="https://cdn-icons-png.flaticon.com/512/2083/2083213.png" width="24" alt="" /></div>
              <div className="badge-text">
                <h5>AI dự đoán thông minh</h5>
                <p>Mô hình AI độc quyền của HomeMatch</p>
              </div>
            </div>
            <div className="badge-item">
              <div className="badge-icon"><img src="https://cdn-icons-png.flaticon.com/512/3233/3233483.png" width="24" alt="" /></div>
              <div className="badge-text">
                <h5>Phân tích chuyên sâu</h5>
                <p>Báo cáo chi tiết, dễ hiểu</p>
              </div>
            </div>
            <div className="badge-item">
              <div className="badge-icon"><img src="https://cdn-icons-png.flaticon.com/512/1077/1077114.png" width="24" alt="" /></div>
              <div className="badge-text">
                <h5>Hỗ trợ 24/7</h5>
                <p>Đội ngũ chuyên gia luôn sẵn sàng</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPredictorBanner;
