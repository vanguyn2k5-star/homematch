import React from 'react';
import {  CloudUpload, X, ShieldCheck, Sofa, Utensils, Bed, BedDouble,  Flower2, Users, Gamepad2,  Car, TreePine, Sun, Layout, ArrowUpDown, Crosshair,  Box, User, WashingMachine, Check } from 'lucide-react';
import './CustomizationForm.css';

const CustomizationForm = () => {
  return (
    <div className="customization-form">
      {/* Section 1 */}
      <div className="form-section">
        <div className="section-header">
          <div className="section-number">1</div>
          <h2 className="section-title">Thay đổi kích thước & thông tin đất</h2>
        </div>
        
        <div className="form-grid-3">
          <div className="form-group">
            <label>Chiều rộng đất (m)</label>
            <div className="number-input">
              <button>-</button>
              <input type="text" value="5" readOnly />
              <button>+</button>
            </div>
          </div>
          <div className="form-group">
            <label>Chiều dài dự kiến (m)</label>
            <div className="number-input">
              <button>-</button>
              <input type="text" value="20" readOnly />
              <button>+</button>
            </div>
          </div>
          <div className="form-group">
            <label>Diện tích đất</label>
            <div className="input-with-suffix">
              <input type="text" value="100" readOnly />
              <span>m²</span>
            </div>
          </div>
          <div className="form-group">
            <label>Hướng đất</label>
            <div className="select-with-icon">
              <select className="form-select">
                <option>Tây Nam</option>
                <option>Đông Bắc</option>
              </select>
              <Crosshair size={16} className="select-icon" />
            </div>
          </div>
        </div>

        <div className="form-grid-2-custom">
          <div className="left-col">
            <div className="form-grid-2">
              <div className="form-group">
                <label>Diện tích xây dựng dự kiến</label>
                <div className="input-with-suffix">
                  <input type="text" value="80" readOnly />
                  <span>m²</span>
                </div>
              </div>
              <div className="form-group">
                <label>Số tầng</label>
                <select className="form-select">
                  <option>3 tầng</option>
                  <option>2 tầng</option>
                  <option>4 tầng</option>
                </select>
              </div>
            </div>
            
            <div className="form-group mt-16">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ margin: 0 }}>Mật độ xây dựng (%)</label>
                <span className="current-val" style={{ fontWeight: '700', color: '#0F172A', fontSize: '14px' }}>80%</span>
              </div>
              <div className="range-slider-container">
                <div className="range-track">
                  <div className="range-fill" style={{ width: '80%' }}></div>
                  <div className="range-thumb" style={{ left: '80%' }}></div>
                </div>
                <div className="range-labels">
                  <span>30%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="right-col">
            <div className="suggestion-box">
              <span className="suggest-label">Kích thước gợi ý</span>
              <h4>5m x 20m</h4>
              <p>Kích thước phổ biến, tối ưu công năng và chi phí</p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="form-section">
        <div className="section-header">
          <div className="section-number">2</div>
          <h2 className="section-title">Thay đổi công năng</h2>
        </div>
        <p className="section-subtitle">Chọn các không gian bạn muốn thêm, bớt hoặc điều chỉnh</p>
        
        <div className="features-grid">
          {/* Column 1 */}
          <div className="feature-col">
            <div className="feature-item">
              <span className="feature-name"><Sofa size={16} /> Phòng khách</span>
              <div className="feature-select-wrapper">
                <select className="feature-select borderless"><option>Giữ nguyên</option></select>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-name"><Utensils size={16} /> Phòng bếp + ăn</span>
              <div className="feature-select-wrapper">
                <select className="feature-select borderless"><option>Giữ nguyên</option></select>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-name"><Bed size={16} /> Phòng ngủ</span>
              <div className="number-input small">
                <button>-</button>
                <input type="text" value="3" readOnly />
                <button>+</button>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-name"><BedDouble size={16} /> Phòng ngủ master</span>
              <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
            </div>
            <div className="feature-item">
              <span className="feature-name"><User size={16} /> Phòng làm việc</span>
              <label className="toggle-switch"><input type="checkbox" /><span className="slider"></span></label>
            </div>
          </div>

          {/* Column 2 */}
          <div className="feature-col">
            <div className="feature-item">
              <span className="feature-name"><Flower2 size={16} /> Phòng thờ</span>
              <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
            </div>
            <div className="feature-item">
              <span className="feature-name"><Users size={16} /> Phòng sinh hoạt chung</span>
              <label className="toggle-switch"><input type="checkbox" /><span className="slider"></span></label>
            </div>
            <div className="feature-item">
              <span className="feature-name"><Gamepad2 size={16} /> Phòng giải trí</span>
              <label className="toggle-switch"><input type="checkbox" /><span className="slider"></span></label>
            </div>
            <div className="feature-item">
              <span className="feature-name"><WashingMachine size={16} /> Phòng giặt</span>
              <label className="toggle-switch"><input type="checkbox" /><span className="slider"></span></label>
            </div>
            <div className="feature-item">
              <span className="feature-name"><Box size={16} /> Kho</span>
              <label className="toggle-switch"><input type="checkbox" /><span className="slider"></span></label>
            </div>
          </div>

          {/* Column 3 */}
          <div className="feature-col">
            <div className="feature-item">
              <span className="feature-name"><Car size={16} /> Gara ô tô</span>
              <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
            </div>
            <div className="feature-item">
              <span className="feature-name"><TreePine size={16} /> Tiểu cảnh / Sân vườn</span>
              <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
            </div>
            <div className="feature-item">
              <span className="feature-name"><Sun size={16} /> Sân thượng</span>
              <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
            </div>
            <div className="feature-item">
              <span className="feature-name"><Layout size={16} /> Ban công</span>
              <div className="feature-select-wrapper">
                <select className="feature-select borderless"><option>Giữ nguyên</option></select>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-name"><ArrowUpDown size={16} /> Thang máy</span>
              <label className="toggle-switch"><input type="checkbox" /><span className="slider"></span></label>
            </div>
          </div>
        </div>

        <div className="form-group mt-16">
          <label>Ghi chú thêm về công năng (nếu có)</label>
          <textarea className="form-textarea" placeholder="Ví dụ: Tôi muốn phòng bếp rộng hơn, thêm đảo bếp và cửa sổ lớn..." rows="3"></textarea>
          <div className="textarea-counter">0/500</div>
        </div>
      </div>

      {/* Section 3 */}
      <div className="form-section">
        <div className="section-header">
          <div className="section-number">3</div>
          <h2 className="section-title">Phong cách thiết kế mong muốn</h2>
        </div>
        
        <div className="styles-grid">
          <div className="style-card active">
            <img src="https://loremflickr.com/200/120/modern,interior?random=1" alt="Style" />
            <div className="style-name">Hiện đại</div>
            <div className="check-icon"><Check size={14} strokeWidth={3} /></div>
          </div>
          <div className="style-card">
            <img src="https://loremflickr.com/200/120/minimal,interior?random=2" alt="Style" />
            <div className="style-name">Tối giản (Minimal)</div>
          </div>
          <div className="style-card">
            <img src="https://loremflickr.com/200/120/classic,interior?random=3" alt="Style" />
            <div className="style-name">Tân cổ điển</div>
          </div>
          <div className="style-card">
            <img src="https://loremflickr.com/200/120/japandi,interior?random=4" alt="Style" />
            <div className="style-name">Japandi</div>
          </div>
          <div className="style-card">
            <img src="https://loremflickr.com/200/120/indochine,interior?random=5" alt="Style" />
            <div className="style-name">Indochine</div>
          </div>
          <div className="style-card">
            <img src="https://loremflickr.com/200/120/luxury,interior?random=6" alt="Style" />
            <div className="style-name">Luxury</div>
          </div>
        </div>
      </div>

      {/* Section 4 */}
      <div className="form-section">
        <div className="section-header">
          <div className="section-number">4</div>
          <h2 className="section-title">Vật liệu & mức độ hoàn thiện</h2>
        </div>
        
        <div className="form-grid-2">
          <div className="form-group">
            <label>Mức hoàn thiện</label>
            <select className="form-select">
              <option>Khá</option>
              <option>Cao cấp</option>
            </select>
          </div>
          <div className="form-group">
            <label>Vật liệu yêu thích (nếu có)</label>
            <div className="tags-container">
              <span className="tag">Gỗ tự nhiên <X size={12}/></span>
              <span className="tag">Kính cường lực <X size={12}/></span>
              <span className="tag">Đá tự nhiên <X size={12}/></span>
              <span className="tag add-tag">+ Thêm vật liệu</span>
            </div>
          </div>
        </div>

        <div className="form-group mt-16">
          <label>Ghi chú vật liệu</label>
          <div className="textarea-wrapper">
            <textarea className="form-textarea" rows="2" defaultValue="Ưu tiên vật liệu bền đẹp, dễ bảo trì, phù hợp khí hậu Việt Nam."></textarea>
            <div className="textarea-counter">63/500</div>
          </div>
        </div>
      </div>

      {/* Section 5 */}
      <div className="form-section">
        <div className="section-header">
          <div className="section-number">5</div>
          <h2 className="section-title">Tải lên tài liệu & hình ảnh tham khảo</h2>
        </div>
        <p className="section-subtitle">Giúp kiến trúc sư hiểu rõ hơn về nhu cầu của bạn</p>
        
        <div className="upload-grid">
          <div className="upload-zone">
            <CloudUpload size={24} color="#64748B" strokeWidth={1.5} />
            <p>Kéo thả tệp hoặc bấm để tải lên</p>
            <span>Hỗ trợ: JPG, PNG, PDF, DWG (tối đa 20MB)</span>
          </div>
          
          <div className="uploaded-file-card">
            <img src="/images/thiet-ke/design-1.jpg" alt="File" />
            <div className="file-info">
              <span className="file-name">Sổ đỏ.jpg</span>
              <span className="file-size">2.3 MB</span>
            </div>
            <button className="remove-file" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><X size={14} /></button>
          </div>
          
          <div className="uploaded-file-card">
            <img src="/images/thiet-ke/design-2.jpg" alt="File" />
            <div className="file-info">
              <span className="file-name">Hiện trạng đất.png</span>
              <span className="file-size">1.8 MB</span>
            </div>
            <button className="remove-file" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><X size={14} /></button>
          </div>
          
          <div className="uploaded-file-card">
            <img src="/images/thiet-ke/design-3.jpg" alt="File" />
            <div className="file-info">
              <span className="file-name">Mẫu nhà yêu thích.jpg</span>
              <span className="file-size">2.1 MB</span>
            </div>
            <button className="remove-file" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><X size={14} /></button>
          </div>
          
          <div className="uploaded-file-card doc-file">
            <div className="doc-icon">
              <img src="/images/thiet-ke/design-1.jpg" alt="doc" style={{opacity: 0.1, filter: 'grayscale(1)'}} />
            </div>
            <div className="file-info">
              <span className="file-name">Ghi chú yêu cầu.pdf</span>
              <span className="file-size">1.2 MB</span>
            </div>
            <button className="remove-file" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}><X size={14} /></button>
          </div>
        </div>
      </div>

      {/* Section 6 */}
      <div className="form-section">
        <div className="section-header">
          <div className="section-number">6</div>
          <h2 className="section-title">Thông tin liên hệ & ghi chú</h2>
        </div>
        
        <div className="form-grid-3">
          <div className="form-group">
            <label>Họ và tên</label>
            <input type="text" className="form-input" defaultValue="Nguyễn Văn An" />
          </div>
          <div className="form-group">
            <label>Số điện thoại</label>
            <input type="text" className="form-input" defaultValue="0901 234 567" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="text" className="form-input" defaultValue="nguyenvanan@gmail.com" />
          </div>
        </div>

        <div className="form-group mt-16">
          <label>Ghi chú thêm (nếu có)</label>
          <div className="textarea-wrapper">
            <textarea className="form-textarea" rows="2" defaultValue="Mong muốn nhận phương án tối ưu công năng và chi phí. Cám ơn!"></textarea>
            <div className="textarea-counter">66/500</div>
          </div>
        </div>
      </div>

      {/* Form Action Footer */}
      <div className="form-action-footer">
        <div className="action-info">
          <ShieldCheck size={24} color="#0F172A" />
          <div>
            <h4>Gửi yêu cầu để nhận tư vấn & báo giá</h4>
            <p>Kiến trúc sư sẽ liên hệ trong vòng 24h để tư vấn và báo giá chi tiết.</p>
          </div>
        </div>
        <div className="action-buttons">
          <button className="btn-primary-full submit-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>Gửi yêu cầu tùy chỉnh</button>
          <span className="security-note"><ShieldCheck size={12}/> Thông tin của bạn được bảo mật tuyệt đối</span>
        </div>
      </div>
    </div>
  );
};

export default CustomizationForm;
