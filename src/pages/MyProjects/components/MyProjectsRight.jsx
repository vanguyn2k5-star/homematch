import React from 'react';
import { FileText, Clock, CheckCircle, DollarSign, Calendar, CheckSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../../context/AppContext';
import './MyProjectsRight.css';

const MyProjectsRight = () => {
  const navigate = useNavigate();
  const { myProjects } = useAppContext();
  
  const totalProjects = myProjects ? myProjects.length : 0;
  const completedProjects = myProjects ? myProjects.filter(p => p.status === 'Hoàn thành').length : 0;
  const activeProjects = totalProjects - completedProjects;

  return (
    <aside className="mp-right">
      {/* Project Overview */}
      <div className="mp-r-widget">
        <div className="mp-r-header">
          <h3>Tổng quan dự án</h3>
        </div>
        
        <div className="mp-overview-grid">
          <div className="mp-ov-card">
            <div className="mp-ov-icon-wrap orange">
              <FileText size={16} />
            </div>
            <div className="mp-ov-label">Tổng dự án</div>
            <div className="mp-ov-val">{totalProjects}</div>
            <div className="mp-ov-sub">Dự án</div>
          </div>
          <div className="mp-ov-card">
            <div className="mp-ov-icon-wrap blue">
              <Clock size={16} />
            </div>
            <div className="mp-ov-label">Đang thực hiện</div>
            <div className="mp-ov-val">{activeProjects}</div>
            <div className="mp-ov-sub">Dự án</div>
          </div>
          <div className="mp-ov-card">
            <div className="mp-ov-icon-wrap green">
              <CheckCircle size={16} />
            </div>
            <div className="mp-ov-label">Hoàn thành</div>
            <div className="mp-ov-val">{completedProjects}</div>
            <div className="mp-ov-sub">Dự án</div>
          </div>
          <div className="mp-ov-card">
            <div className="mp-ov-icon-wrap green2">
              <DollarSign size={16} />
            </div>
            <div className="mp-ov-label">Tổng chi phí ước tính</div>
            <div className="mp-ov-val">~ 0.00</div>
            <div className="mp-ov-sub">Tỷ VND</div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mp-r-widget">
        <div className="mp-r-header">
          <h3>Hoạt động gần đây</h3>
          <span onClick={() => navigate('/dashboard/thong-bao')} className="mp-r-link" style={{ cursor: 'pointer' }}>Xem tất cả</span>
        </div>
        
        <div className="mp-activity-list">
          <div className="mp-act-item">
            <div className="mp-act-icon orange"><FileText size={14} /></div>
            <div className="mp-act-text">
              <p><strong>KTS. Nguyễn Hoàng Nam</strong> đã gửi bản thiết kế 3D mặt tiền.</p>
              <span>20 phút trước</span>
            </div>
          </div>
          
          <div className="mp-act-item">
            <div className="mp-act-icon green"><CheckSquare size={14} /></div>
            <div className="mp-act-text">
              <p>Dự án "<strong>Biệt thự vườn nghỉ dưỡng</strong>" đã được cập nhật tiến độ.</p>
              <span>2 giờ trước</span>
            </div>
          </div>
          
          <div className="mp-act-item">
            <div className="mp-act-icon purple"><Calendar size={14} /></div>
            <div className="mp-act-text">
              <p>Bạn có lịch tư vấn với <strong>KTS. Trần Minh Đức</strong> vào 22/05.</p>
              <span>5 giờ trước</span>
            </div>
          </div>
          
          <div className="mp-act-item">
            <div className="mp-act-icon green"><DollarSign size={14} /></div>
            <div className="mp-act-text">
              <p>Hóa đơn <strong>#INV240515</strong> đã được thanh toán thành công.</p>
              <span>1 ngày trước</span>
            </div>
          </div>
        </div>
      </div>

      {/* Support Widget */}
      <div className="mp-r-widget mp-support-widget">
        <div className="mp-support-stars">
          <div className="star s1"></div>
          <div className="star s2"></div>
          <div className="star s3"></div>
        </div>
        <div className="mp-support-content">
          <h3>Trợ lý AI HomeMatch</h3>
          <p>Bạn cần tư vấn phong thủy hay thiết kế? Hãy hỏi tôi ngay!</p>
          <button className="mp-support-btn" onClick={(e) => { e.preventDefault(); navigate('/ai-home-advisor'); }}>Chat với AI</button>
        </div>
        <img src="/images/trang-chu/robot_assistant.png" alt="AI Assistant" className="mp-support-illus" />
      </div>
    </aside>
  );
};

export default MyProjectsRight;
