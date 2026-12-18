import React, { useState, useRef, useEffect } from 'react';
import { Download, Mail, MessageCircle, Layers, FileText, FileSpreadsheet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ActionMenu.css';

const formatCurrency = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + ' đ';
};

const ActionMenu = ({ result }) => {
  const navigate = useNavigate();
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const downloadRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (downloadRef.current && !downloadRef.current.contains(event.target)) {
        setShowDownloadMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDownloadCSV = (e) => {
    e.stopPropagation();
    if (!result || !result.breakdown) return;
    
    const rows = [["Hang muc thi cong", "Thanh tien (VND)"]];
    result.breakdown.forEach(item => {
      rows.push([item.title, item.total]);
    });
    rows.push(["Tong cong", result.totalCost]);
    
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "du_toan_xay_dung.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowDownloadMenu(false);
  };

  const handleDownloadPDF = async (e) => {
    e.stopPropagation();
    if (!result || !result.breakdown) return;

    try {
      setIsGeneratingPDF(true);
      setShowDownloadMenu(false);
      
      // Defensive imports to handle ESM/CJS differences
      const jsPDFModule = await import('jspdf');
      const jsPDF = jsPDFModule.jsPDF || jsPDFModule.default;
      
      const html2canvasModule = await import('html2canvas');
      const html2canvas = html2canvasModule.default || html2canvasModule;

      const element = document.getElementById('pdf-report-template');
      if (!element) throw new Error("Không tìm thấy template PDF trong DOM.");

      // Show it temporarily off-screen to render
      element.style.display = 'block';
      element.style.position = 'absolute';
      element.style.left = '-9999px';
      
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      
      // Hide it back
      element.style.display = 'none';
      element.style.position = 'static';
      element.style.left = 'auto';

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save("DuToan_ChiPhi_XayDung.pdf");
    } catch (err) {
      console.error("Lỗi khi tạo PDF:", err);
      alert("Lỗi khi tải thư viện: " + err.message + "\n\nGiải pháp: Bạn vui lòng nhấn Ctrl+C ở Terminal để tắt server và gõ lại lệnh 'npm run dev' nhé!");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleEmail = () => {
    if (!result) return;
    const subject = encodeURIComponent("Báo cáo dự toán chi phí xây dựng");
    const body = encodeURIComponent(`Chào bạn,\n\nĐây là tóm tắt dự toán chi phí xây dựng của bạn:\n- Tổng chi phí ước tính: ${formatCurrency(result.totalCost)}\n- Tổng diện tích sàn: ${result.totalFloorArea} m2\n\nVui lòng truy cập website để xem chi tiết các hạng mục phần thô, hoàn thiện và thiết bị.\n\nTrân trọng!`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleConsult = () => navigate('/yeu-cau-tu-van');

  return (
    <div className="ce-block" style={{ padding: '24px' }}>
      <h3 className="ce-block-title">Hành động</h3>
      
      <div className="ce-action-list">
        
        <div 
          className="ce-action-item ce-dropdown-container" 
          onClick={() => !isGeneratingPDF && setShowDownloadMenu(!showDownloadMenu)} 
          style={{ cursor: isGeneratingPDF ? 'wait' : 'pointer', opacity: isGeneratingPDF ? 0.7 : 1 }}
          ref={downloadRef}
        >
          <div className="ce-action-icon"><Download size={16} /></div>
          <div className="ce-action-text">
            <h4>{isGeneratingPDF ? 'Đang tạo PDF...' : 'Tải báo cáo dự toán'}</h4>
            <p>PDF, Excel (CSV)</p>
          </div>

          {showDownloadMenu && (
            <div className="ce-action-dropdown">
              <div className="ce-dropdown-item" onClick={handleDownloadPDF}>
                <FileText size={16} className="ce-dropdown-icon text-red" />
                <span>Tải file PDF (Bản đẹp)</span>
              </div>
              <div className="ce-dropdown-item" onClick={handleDownloadCSV}>
                <FileSpreadsheet size={16} className="ce-dropdown-icon text-green" />
                <span>Tải file Excel (CSV)</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="ce-action-item" onClick={handleEmail} style={{ cursor: 'pointer' }}>
          <div className="ce-action-icon"><Mail size={16} /></div>
          <div className="ce-action-text">
            <h4>Gửi dự toán cho email</h4>
            <p>Chia sẻ với người khác</p>
          </div>
        </div>
        
        <div className="ce-action-item" onClick={handleConsult} style={{ cursor: 'pointer' }}>
          <div className="ce-action-icon"><MessageCircle size={16} /></div>
          <div className="ce-action-text">
            <h4>Yêu cầu tư vấn chi tiết</h4>
            <p>KTS sẽ liên hệ tư vấn</p>
          </div>
        </div>
        
        <div className="ce-action-item" style={{ cursor: 'pointer', opacity: 0.7 }}>
          <div className="ce-action-icon"><Layers size={16} /></div>
          <div className="ce-action-text">
            <h4>So sánh phương án</h4>
            <p>Đang phát triển</p>
          </div>
        </div>
      </div>

      {/* Hidden PDF Template */}
      <div 
        id="pdf-report-template" 
        style={{ 
          position: 'absolute', 
          left: '-9999px',
          top: 0,
          width: '800px', 
          padding: '40px', 
          background: '#FFFFFF', 
          color: '#0F172A', 
          fontFamily: 'Arial, sans-serif' 
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #3B82F6', paddingBottom: '20px', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '26px', fontWeight: 'bold', color: '#1E3A8A', margin: 0, textTransform: 'uppercase' }}>BÁO CÁO DỰ TOÁN XÂY DỰNG</h2>
              <p style={{ color: '#64748B', margin: '6px 0 0', fontSize: '14px' }}>Bảng bóc tách chi phí dự kiến</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#0F172A' }}>HomeMatch AI</h3>
              <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#64748B' }}>homematch.vn</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '40px', marginBottom: '32px', background: '#F8FAFC', padding: '24px', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
            <div>
              <p style={{ fontSize: '13px', color: '#64748B', margin: '0 0 6px', fontWeight: '500' }}>Tổng chi phí ước tính</p>
              <h3 style={{ fontSize: '32px', color: '#EA580C', margin: 0, fontWeight: '800' }}>{result ? formatCurrency(result.totalCost) : '0 đ'}</h3>
            </div>
            <div style={{ borderLeft: '1px solid #CBD5E1', paddingLeft: '40px' }}>
              <p style={{ fontSize: '13px', color: '#64748B', margin: '0 0 6px', fontWeight: '500' }}>Tổng diện tích sàn</p>
              <h3 style={{ fontSize: '24px', color: '#0F172A', margin: 0, marginTop: '4px', fontWeight: '700' }}>{result?.totalFloorArea} m²</h3>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#EFF6FF', color: '#1E3A8A' }}>
                <th style={{ padding: '14px', textAlign: 'left', borderBottom: '2px solid #BFDBFE' }}>STT</th>
                <th style={{ padding: '14px', textAlign: 'left', borderBottom: '2px solid #BFDBFE' }}>Hạng mục thi công</th>
                <th style={{ padding: '14px', textAlign: 'right', borderBottom: '2px solid #BFDBFE' }}>Thành tiền (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              {result?.breakdown?.map((item, idx) => (
                <tr key={idx}>
                  <td style={{ padding: '16px 14px', color: '#64748B', borderBottom: '1px solid #E2E8F0', fontSize: '14px' }}>{idx + 1}</td>
                  <td style={{ padding: '16px 14px', fontWeight: '600', color: '#334155', borderBottom: '1px solid #E2E8F0', fontSize: '15px' }}>{item.title}</td>
                  <td style={{ padding: '16px 14px', textAlign: 'right', fontWeight: '700', color: '#0F172A', borderBottom: '1px solid #E2E8F0', fontSize: '15px' }}>{formatCurrency(item.total)}</td>
                </tr>
              ))}
              <tr style={{ background: '#F8FAFC' }}>
                <td colSpan="2" style={{ padding: '20px 14px', fontWeight: 'bold', textAlign: 'right', fontSize: '16px', color: '#334155' }}>TỔNG CỘNG</td>
                <td style={{ padding: '20px 14px', fontWeight: '800', textAlign: 'right', color: '#EA580C', fontSize: '18px' }}>{result ? formatCurrency(result.totalCost) : '0 đ'}</td>
              </tr>
            </tbody>
          </table>
          
          <div style={{ marginTop: '50px', paddingTop: '20px', borderTop: '1px solid #E2E8F0', fontSize: '12px', color: '#94A3B8', textAlign: 'center', lineHeight: '1.6' }}>
            * Báo giá này được tạo tự động bởi AI của HomeMatch và mang tính chất tham khảo.<br/>
            Vui lòng liên hệ với kiến trúc sư hoặc nhà thầu để có báo giá chi tiết và chính xác nhất dựa trên thực tế công trình.
          </div>
        </div>
    </div>
  );
};

export default ActionMenu;
