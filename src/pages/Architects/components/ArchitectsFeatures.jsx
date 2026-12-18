import React from 'react';
import { ShieldCheck, Shield, Headset, ShieldEllipsis } from 'lucide-react';
import './ArchitectsFeatures.css';

const ArchitectsFeatures = () => {
  return (
    <div className="architects-features-wrapper">
      <div className="container">
        <div className="architects-features">
          <div className="feature-item">
            <div className="feature-icon-circle">
              <ShieldCheck size={24} color="#D49B55" strokeWidth={2.5} />
            </div>
            <div className="feature-text">
              <h4>Đảm bảo chất lượng</h4>
              <p>KTS được xét duyệt kỹ lưỡng</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon-circle">
              <Shield size={24} color="#D49B55" strokeWidth={2.5} />
            </div>
            <div className="feature-text">
              <h4>Bảo mật thông tin</h4>
              <p>Cam kết bảo mật tuyệt đối</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon-circle">
              <Headset size={24} color="#D49B55" strokeWidth={2.5} />
            </div>
            <div className="feature-text">
              <h4>Hỗ trợ 24/7</h4>
              <p>Đội ngũ hỗ trợ luôn sẵn sàng</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon-circle">
              <ShieldEllipsis size={24} color="#D49B55" strokeWidth={2.5} />
            </div>
            <div className="feature-text">
              <h4>Không phí trung gian</h4>
              <p>Kết nối trực tiếp với KTS</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectsFeatures;
