import React from 'react';
import { Home } from 'lucide-react';
import './JourneyQuote.css';

const JourneyQuote = () => {
  return (
    <div className="mj-card mj-quote-card">
      <div className="mj-qc-icon-wrap">
        <Home size={24} className="text-blue" />
      </div>
      <p className="mj-qc-text">"Mỗi bước nhỏ hôm nay<br/>đều đưa bạn gần hơn đến ngôi nhà<br/>mơ ước."</p>
      <p className="mj-qc-author">- HomeMatch</p>
    </div>
  );
};

export default JourneyQuote;
