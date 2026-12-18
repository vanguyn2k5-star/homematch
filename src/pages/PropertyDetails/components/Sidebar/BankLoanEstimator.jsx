import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import './BankLoanEstimator.css';

const parsePrice = (priceStr) => {
  if (!priceStr) return 3000000000;
  const lowerStr = priceStr.toLowerCase();
  let match = lowerStr.match(/([\d,\.]+)/);
  if (!match) return 3000000000;
  
  let numStr = match[1].replace(',', '.');
  let val = parseFloat(numStr);
  
  if (lowerStr.includes('tỷ')) return val * 1000000000;
  if (lowerStr.includes('triệu')) return val * 1000000;
  return val;
};

const formatVND = (val) => {
  return new Intl.NumberFormat('vi-VN').format(Math.round(val)) + ' đ';
};

const BankLoanEstimator = ({ property }) => {
  const [years, setYears] = useState(20);
  
  const propertyPrice = parsePrice(property?.price);
  const ownCapital = propertyPrice * 0.3;
  const loanAmount = propertyPrice * 0.7;
  
  const interestRate = 0.085; // 8.5% year
  const r = interestRate / 12;
  const n = years * 12;
  
  // PMT Formula
  const monthlyPayment = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return (
    <div className="pd-block pd-loan-block">
      <h3 className="pd-block-title">Ước tính vay ngân hàng</h3>
      
        <div className="pd-loan-rows">
        <div className="pd-loan-row">
          <span className="pd-loan-label">Giá trị căn nhà</span>
          <span className="pd-loan-val">{formatVND(propertyPrice)}</span>
        </div>
        <div className="pd-loan-row">
          <span className="pd-loan-label">Vốn tự có (30%)</span>
          <span className="pd-loan-val">{formatVND(ownCapital)}</span>
        </div>
        <div className="pd-loan-row">
          <span className="pd-loan-label">Số tiền vay (70%)</span>
          <span className="pd-loan-val">{formatVND(loanAmount)}</span>
        </div>
        
        <div className="pd-loan-row pd-loan-input-row">
          <span className="pd-loan-label">Thời hạn vay</span>
          <div className="pd-loan-dropdown" style={{ position: 'relative' }}>
            <select 
              value={years} 
              onChange={(e) => setYears(Number(e.target.value))}
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
            >
              {[5, 10, 15, 20, 25, 30].map(y => (
                <option key={y} value={y}>{y} năm</option>
              ))}
            </select>
            <span>{years} năm</span>
            <ChevronDown size={14} />
          </div>
        </div>
        
        <div className="pd-loan-row">
          <span className="pd-loan-label">Lãi suất ước tính</span>
          <span className="pd-loan-val">8.5%/năm <ChevronRight size={14} style={{display: 'inline', verticalAlign: 'middle', marginTop: '-2px'}}/></span>
        </div>
      </div>

      <div className="pd-loan-result">
        <span className="pd-loan-result-label">Số tiền trả hàng tháng</span>
        <span className="pd-loan-result-val">~ {formatVND(monthlyPayment)}</span>
      </div>

      <div className="pd-arch-footer-link" style={{ marginTop: '16px' }}>
        Xem chi tiết khoản vay <ChevronRight size={14} style={{display: 'inline', verticalAlign: 'middle', marginTop: '-2px'}}/>
      </div>
    </div>
  );
};

export default BankLoanEstimator;
