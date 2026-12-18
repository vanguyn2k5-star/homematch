import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import './DetailedEstimateTable.css';

const formatCurrency = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + ' đ';
};

const DetailedEstimateTable = ({ result }) => {
  const [expanded, setExpanded] = useState([1, 2, 3, 4]);
  const [estimateData, setEstimateData] = useState([]);

  useEffect(() => {
    if (result && result.breakdown) {
      setEstimateData(result.breakdown);
    }
  }, [result]);

  const toggleExpand = (id) => {
    if (expanded.includes(id)) {
      setExpanded(expanded.filter(item => item !== id));
    } else {
      setExpanded([...expanded, id]);
    }
  };

  return (
    <div className="ce-block">
      <h3 className="ce-block-title">Chi tiết dự toán</h3>
      
      <div className="ce-table-wrap">
        <table className="ce-table">
          <thead>
            <tr>
              <th style={{ width: '30%' }}>Hạng mục</th>
              <th style={{ width: '15%', textAlign: 'center' }}>Diện tích</th>
              <th style={{ width: '20%', textAlign: 'right' }}>Đơn giá (đ/m²)</th>
              <th style={{ width: '20%', textAlign: 'right' }}>Thành tiền (đ)</th>
              <th style={{ width: '15%', textAlign: 'right' }}>Tỷ lệ</th>
            </tr>
          </thead>
          <tbody>
            {estimateData.map(group => {
              const isExpanded = expanded.includes(group.id);
              return (
                <React.Fragment key={group.id}>
                  {/* Group Header Row */}
                  <tr className="ce-tr-group" onClick={() => toggleExpand(group.id)}>
                    <td>
                      <div className="ce-group-title">
                        <span className="ce-group-icon">
                          {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </span>
                        {group.title}
                      </div>
                    </td>
                    <td></td>
                    <td></td>
                    <td style={{ textAlign: 'right', fontWeight: '700' }}>{formatCurrency(group.total).replace(' đ', '')}</td>
                    <td style={{ textAlign: 'right', fontWeight: '700' }}>{group.pct}</td>
                  </tr>
                  
                  {/* Item Rows */}
                  {isExpanded && group.items.map((item, idx) => (
                    <tr key={idx} className="ce-tr-item">
                      <td><span className="ce-item-name">• {item.name}</span></td>
                      <td style={{ textAlign: 'center' }}>{item.area}</td>
                      <td style={{ textAlign: 'right' }}>{formatCurrency(item.price).replace(' đ', '')}</td>
                      <td style={{ textAlign: 'right' }}>{formatCurrency(item.sum).replace(' đ', '')}</td>
                      <td></td>
                    </tr>
                  ))}
                </React.Fragment>
              );
            })}
            
            {/* Total Row */}
            <tr className="ce-tr-total">
              <td colSpan={3}>TỔNG CỘNG</td>
              <td colSpan={2} style={{ textAlign: 'right' }}>{result ? formatCurrency(result.totalCost) : '0 đ'}</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="ce-table-note">
        * Đơn giá tham khảo tại thời điểm 05/2025. Giá vật liệu có thể thay đổi theo thời điểm.
      </div>
    </div>
  );
};

export default DetailedEstimateTable;
