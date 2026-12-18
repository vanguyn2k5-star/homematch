import React from 'react';
import { Play } from 'lucide-react';
import './IntroVideo.css';

const IntroVideo = () => {
  return (
    <div className="ad-card">
      <h3 className="ad-card-title">Video giới thiệu</h3>
      
      <div className="iv-video-wrap">
        <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=400&auto=format&fit=crop" alt="Video Thumbnail" className="iv-thumbnail" />
        <div className="iv-overlay">
          <button className="iv-play-btn" onClick={(e) => { e.preventDefault(); const t = e.currentTarget; t.style.transform = 'scale(0.95)'; setTimeout(() => { if(t) t.style.transform = ''; }, 150); }}>
            <Play size={20} fill="#FFFFFF" color="#FFFFFF" />
          </button>
        </div>
        <div className="iv-duration">02:45</div>
      </div>
      
      <p className="iv-desc">
        Giới thiệu về hành trình và triết lý thiết kế của tôi
      </p>
    </div>
  );
};

export default IntroVideo;
