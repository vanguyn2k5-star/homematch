import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ExploreAISection.css';

const ExploreAISection = () => {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const analyze = () => {
    const value = prompt.trim();
    if (!value) return;
    navigate(`/ai-home-advisor?prompt=${encodeURIComponent(value)}`);
  };

  return (
    <div className="explore-ai-section">
      <div className="ai-section-left">
        <div className="ai-header">
          <img src="/images/support-robot.png" alt="AI Robot" className="ai-robot" />
          <div className="ai-intro">
            <h2 className="ai-title">HomeMatch AI Gợi ý khu vực</h2>
            <p className="ai-desc">Hãy mô tả nhu cầu của bạn, chúng tôi sẽ tìm khu vực phù hợp nhất!</p>
          </div>
        </div>
        
        <div className="ai-input-container">
          <input 
            type="text" 
            placeholder="Tôi có 3 tỷ, muốn nơi yên tĩnh, gần trung tâm và có tiềm năng tăng giá..." 
            className="ai-input"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyDown={(event) => { if (event.key === 'Enter') analyze(); }}
          />
          <button className="ai-analyze-btn" disabled={!prompt.trim()} onClick={analyze}>Phân tích</button>
        </div>
        
        <div className="ai-prompts">
          <span className="prompt-label">Ví dụ câu hỏi:</span>
          <div className="prompt-chips">
            {['Khu vực nào phù hợp để mua nhà 3 tỷ?', 'Nơi nào có không khí trong lành?', 'Khu vực nào tiềm năng tăng giá cao?'].map(example => <button type="button" key={example} className="prompt-chip" onClick={() => setPrompt(example)}>{example}</button>)}
          </div>
        </div>
      </div>
      
      <div className="ai-section-right">
        <div className="ai-checklist-header">
          <ShieldCheck size={20} className="text-green" />
          <h3 className="checklist-title">Gợi ý khu vực phù hợp với bạn</h3>
        </div>
        
        <div className="ai-checklist">
          <div className="checklist-item">
            <CheckCircle2 size={16} className="text-green" />
            <span>Gợi ý khu vực phù hợp với bạn</span>
          </div>
          <div className="checklist-item">
            <CheckCircle2 size={16} className="text-green" />
            <span>Gần trung tâm, thuận tiện di chuyển</span>
          </div>
          <div className="checklist-item">
            <CheckCircle2 size={16} className="text-green" />
            <span>Môi trường sống trong lành, yên tĩnh</span>
          </div>
          <div className="checklist-item">
            <CheckCircle2 size={16} className="text-green" />
            <span>Giá cả phù hợp với ngân sách 3 tỷ</span>
          </div>
          <div className="checklist-item">
            <CheckCircle2 size={16} className="text-green" />
            <span>Tiềm năng tăng giá cao trong 3 - 5 năm</span>
          </div>
        </div>
        
        <button className="ai-results-btn" onClick={() => navigate(`/ket-qua-goi-y${prompt.trim() ? `?prompt=${encodeURIComponent(prompt.trim())}` : ''}`)}>
          Xem kết quả gợi ý <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default ExploreAISection;
