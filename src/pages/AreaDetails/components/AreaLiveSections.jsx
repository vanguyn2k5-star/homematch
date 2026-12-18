import React from 'react';
import './AreaOverview.css';

const AreaLiveSections = ({ areaData, loading }) => {
  const area = areaData?.area;
  return <>
    <section className="area-overview area-live-section">
      <h3 className="card-title">Tổng quan khu vực</h3>
      <p>{loading ? 'Đang tải dữ liệu khu vực...' : area?.Description || 'Khu vực này chưa có phần mô tả được xác thực.'}</p>
      <div className="area-live-meta"><span>Dân số: {area?.Population ?? 'Chưa có dữ liệu'}</span><span>Diện tích: {area?.AreaKm2 ? `${area.AreaKm2} km²` : 'Chưa có dữ liệu'}</span></div>
    </section>
    <section className="area-overview area-live-section">
      <h3 className="card-title">Thị trường khu vực</h3>
      <p>{areaData?.statistics?.source === 'asking_prices' ? 'Số liệu dưới đây là giá chào bán từ các tin đăng trong database, không phải giá giao dịch thực tế.' : 'Chưa có dữ liệu giá được xác thực cho khu vực này.'}</p>
      <div className="area-live-meta"><span>Thấp nhất: {areaData?.statistics?.askingPriceMin != null ? `${Number(areaData.statistics.askingPriceMin).toLocaleString('vi-VN')} đ` : 'Chưa có'}</span><span>Cao nhất: {areaData?.statistics?.askingPriceMax != null ? `${Number(areaData.statistics.askingPriceMax).toLocaleString('vi-VN')} đ` : 'Chưa có'}</span></div>
    </section>
    <section className="area-overview area-live-section">
      <h3 className="card-title">Dự đoán khu vực</h3>
      <p>Chưa có model dự đoán khu vực được liên kết với AreaId này. Không hiển thị dự báo khi chưa có nguồn dữ liệu xác thực.</p>
    </section>
  </>;
};

export default AreaLiveSections;