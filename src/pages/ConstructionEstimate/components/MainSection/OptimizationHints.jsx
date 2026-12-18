import React, { useState } from 'react';
import { Sparkles, PenTool, Sun, Search, ArrowRight, X } from 'lucide-react';
import './OptimizationHints.css';

const hintsData = [
  {
    id: 1,
    icon: <Sparkles size={16} />,
    color: 'orange',
    title: 'Chọn vật liệu phù hợp',
    desc: 'Sử dụng vật liệu trong nước chất lượng tốt giúp tiết kiệm 10-15% chi phí.',
    details: 'Thay vì sử dụng các loại vật liệu ngoại nhập đắt đỏ, bạn có thể cân nhắc các dòng sản phẩm trong nước có chất lượng tương đương. Việc này giúp tiết kiệm 10-15% tổng chi phí xây dựng, đồng thời giảm thiểu chi phí và rủi ro trong quá trình vận chuyển. Hơn nữa, việc sử dụng vật liệu nội địa thường có nguồn hàng ổn định, dễ dàng thay thế hoặc bảo hành sau này.'
  },
  {
    id: 2,
    icon: <PenTool size={16} />,
    color: 'green',
    title: 'Tối ưu thiết kế',
    desc: 'Thiết kế tối ưu công năng, hạn chế vách ngăn không cần thiết.',
    details: 'Một bản vẽ thiết kế tốt sẽ giúp hạn chế tối đa các không gian thừa thãi. Bạn có thể kết hợp phòng khách, bếp và phòng ăn thành một không gian mở, loại bỏ các vách ngăn không cần thiết. Điều này vừa giúp tiết kiệm vật liệu xây vách, vừa mang lại cảm giác rộng rãi và thoáng đãng hơn cho ngôi nhà. Các cửa sổ và giếng trời cũng nên được bố trí khéo léo để tận dụng ánh sáng và gió tự nhiên.'
  },
  {
    id: 3,
    icon: <Sun size={16} />,
    color: 'orange',
    title: 'Thi công vào mùa thấp điểm',
    desc: 'Thi công vào mùa khô giúp tiết kiệm chi phí và thời gian.',
    details: 'Thời điểm lý tưởng nhất để bắt đầu xây dựng là vào đầu mùa khô. Lúc này thời tiết ít mưa bão, tiến độ thi công sẽ không bị gián đoạn, từ đó giúp bạn tiết kiệm được nhiều chi phí nhân công phát sinh do kéo dài thời gian. Ngoài ra, giá vật liệu xây dựng vào những tháng này thường dễ thương lượng hơn so với giai đoạn cao điểm cuối năm.'
  },
  {
    id: 4,
    icon: <Search size={16} />,
    color: 'green',
    title: 'So sánh báo giá',
    desc: 'Nhận báo giá từ nhiều nhà thầu để chọn phương án tốt nhất.',
    details: 'Việc chọn được một nhà thầu uy tín với mức giá hợp lý là bước quan trọng nhất. Đừng vội quyết định ngay với nhà thầu đầu tiên. Hãy yêu cầu báo giá chi tiết từ 3-5 nhà thầu khác nhau để so sánh các hạng mục. Tuy nhiên, giá rẻ nhất chưa chắc là lựa chọn tốt nhất. Hãy đánh giá năng lực của họ qua các công trình thực tế, quy định rõ ràng trong hợp đồng và chế độ bảo trì.'
  }
];

const OptimizationHints = () => {
  const [selectedHint, setSelectedHint] = useState(null);

  const openModal = (e, hint) => {
    e.preventDefault();
    setSelectedHint(hint);
  };

  const closeModal = () => {
    setSelectedHint(null);
  };

  return (
    <>
      <div className="ce-block" style={{ background: 'transparent', border: 'none', padding: '0' }}>
        <h3 className="ce-block-title">Gợi ý tối ưu chi phí</h3>
        
        <div className="ce-hints-grid">
          {hintsData.map((hint) => (
            <div className="ce-hint-card" key={hint.id}>
              <div className={`ce-hint-icon ${hint.color}`}>{hint.icon}</div>
              <h4>{hint.title}</h4>
              <p>{hint.desc}</p>
              <a href="#" onClick={(e) => openModal(e, hint)}>Xem chi tiết <ArrowRight size={14} /></a>
            </div>
          ))}
        </div>
      </div>

      {selectedHint && (
        <div className="ce-hint-modal-overlay" onClick={closeModal}>
          <div className="ce-hint-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="ce-hint-modal-close" onClick={closeModal}>
              <X size={20} />
            </button>
            <div className={`ce-hint-modal-icon ${selectedHint.color}`}>
              {selectedHint.icon}
            </div>
            <h3>{selectedHint.title}</h3>
            <p className="ce-hint-modal-desc">{selectedHint.details}</p>
            <button className="ce-hint-modal-btn" onClick={closeModal}>Đã hiểu</button>
          </div>
        </div>
      )}
    </>
  );
};

export default OptimizationHints;
