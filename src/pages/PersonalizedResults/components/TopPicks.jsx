import React from 'react';
import { Trophy, ArrowRight, Heart, MapPin, BedDouble, Bath, Maximize, CheckCircle2 } from 'lucide-react';
import './TopPicks.css';

const TopPicks = () => {
  const picks = [
    {
      id: 1,
      rank: 1,
      match: 96,
      image: '/images/mua-nha/nha-pho-1.jpg',
      title: 'Nhà phố hiện đại',
      location: 'Quận 2, TP. Thủ Đức, TP.HCM',
      specs: { beds: 4, baths: 3, area: 120 },
      price: '2.85 tỷ',
      priceDetail: '(23.8 triệu/m²)',
      reasons: [
        'Gần trung tâm, thuận tiện di chuyển',
        'Không gian yên tĩnh, nhiều cây xanh',
        'Tiềm năng tăng giá cao trong 3-5 năm tới'
      ],
      isHot: true
    },
    {
      id: 2,
      rank: 2,
      match: 92,
      image: '/images/mua-nha/nha-pho-2.jpg',
      title: 'Biệt thự mini',
      location: 'Quận 7, TP.HCM',
      specs: { beds: 5, baths: 4, area: 180 },
      price: '3.2 tỷ',
      priceDetail: '(17.8 triệu/m²)',
      reasons: [
        'Không gian sống rộng rãi, thoáng mát',
        'Phù hợp với gia đình 4 người',
        'Khu vực phát triển, nhiều tiện ích'
      ]
    },
    {
      id: 3,
      rank: 3,
      match: 89,
      image: '/images/mua-nha/dat-nen-1.jpg',
      title: 'Đất + xây nhà',
      location: 'Quận 9, TP. Thủ Đức, TP.HCM',
      specs: { area: 100, type: 'Đất thổ cư' },
      price: '2.3 tỷ',
      priceDetail: '(17.8 triệu/m²)',
      reasons: [
        'Giá tốt, tiềm năng tăng giá cao',
        'Dễ dàng thiết kế theo sở thích',
        'Phù hợp với ngân sách của bạn'
      ]
    }
  ];

  return (
    <div className="top-picks-section">
      <div className="section-header">
        <div className="sh-title-group">
          <Trophy size={20} className="text-blue" />
          <h2 className="sh-title">Top lựa chọn phù hợp nhất</h2>
        </div>
        <a href="#" onClick={(e) => e.preventDefault()} className="sh-view-all">Xem tất cả <ArrowRight size={14} /></a>
      </div>
      <p className="sh-desc">Các lựa chọn được AI đánh giá cao nhất dựa trên mức độ phù hợp với nhu cầu của bạn.</p>

      <div className="tp-cards-grid">
        {picks.map((pick) => (
          <div className="tp-card" key={pick.id}>
            <div className="tp-card-image">
              <img src={pick.image} alt={pick.title} />
              
              <div className="tp-rank-badge">
                <div className={`rank-circle rank-${pick.rank}`}>{pick.rank}</div>
              </div>
              
              <div className="tp-match-badge">
                {pick.match}% phù hợp
              </div>
              
              <button className="tp-heart-btn">
                <Heart size={16} />
              </button>
              
              {pick.isHot && <div className="tp-hot-tag">Nổi bật</div>}
            </div>
            
            <div className="tp-card-content">
              <h3 className="tp-card-title">{pick.title}</h3>
              <p className="tp-card-location"><MapPin size={12} /> {pick.location}</p>
              
              <div className="tp-card-specs">
                {pick.specs.beds && <span className="spec-item"><BedDouble size={14} /> {pick.specs.beds} PN</span>}
                {pick.specs.baths && <span className="spec-item"><Bath size={14} /> {pick.specs.baths} WC</span>}
                {pick.specs.area && <span className="spec-item"><Maximize size={14} /> {pick.specs.area} m²</span>}
                {pick.specs.type && <span className="spec-item">{pick.specs.type}</span>}
              </div>
              
              <div className="tp-card-price">
                <span className="price-main">{pick.price}</span>
                <span className="price-sub">{pick.priceDetail}</span>
              </div>
              
              <div className="tp-reasons">
                <div className="reasons-title">Vì sao phù hợp với bạn?</div>
                <ul className="reasons-list">
                  {pick.reasons.map((reason, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={14} className="reason-icon text-green" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button className="tp-action-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
                Xem chi tiết <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPicks;
