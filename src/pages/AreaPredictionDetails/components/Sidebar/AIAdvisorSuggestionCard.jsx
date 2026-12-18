import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import './AIAdvisorSuggestionCard.css';

const AIAdvisorSuggestionCard = () => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = (e) => {
    e.preventDefault();
    setExpanded(!expanded);
  };

  return (
    <div className="aasc-box-modern">
      <h3 className="aasc-title-modern">
        <Sparkles size={18} /> AI Advisor gợi ý
      </h3>
      <p className="aasc-desc-modern">Dựa trên phân tích 50,000+ điểm dữ liệu, AI đánh giá đây là khu vực đáng đầu tư nhất trong trung và dài hạn.</p>
      
      <div className="aasc-list-modern">
        <div className="aasc-item-modern">
          <CheckCircle2 size={16} color="#34D399" />
          <span>Tiềm năng tăng giá đạt +45.6% trong 3 năm tới.</span>
        </div>
        <div className="aasc-item-modern">
          <CheckCircle2 size={16} color="#34D399" />
          <span>Hạ tầng giao thông (Metro, Vành đai) sắp hoàn thiện.</span>
        </div>
        <div className="aasc-item-modern">
          <CheckCircle2 size={16} color="#34D399" />
          <span>Nhu cầu thuê tăng đột biến 15% so với cùng kỳ.</span>
        </div>
      </div>
      
      <div className="aasc-footer-modern">
        <button className="aasc-btn-modern" onClick={toggleExpand}>
          {expanded ? 'Thu gọn phân tích' : 'Xem phân tích chuyên sâu'}
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        
        {expanded && (
          <div className="aasc-expanded-content">
            <strong>Nhận định chuyên sâu:</strong><br/><br/>
            Dự báo dòng tiền đầu tư sẽ đổ dồn về khu vực này trong quý 4/2025. 
            Mật độ dân số trẻ cao cùng sự dịch chuyển của các tập đoàn công nghệ lớn 
            đang tạo ra một "hệ sinh thái" bất động sản bền vững.
            Khuyến nghị phân bổ 40% danh mục đầu tư vào các căn hộ ven sông hoặc nhà phố thương mại (shophouse).
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAdvisorSuggestionCard;
