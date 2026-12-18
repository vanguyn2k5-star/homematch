import React from 'react';
import './AboutTeam.css';

const IconLinkedin = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const IconFacebook = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const IconMail = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 6l-10 7L2 6" />
  </svg>
);

const AboutTeam = () => {
  const teamMembers = [
    {
      name: "Nguyễn Văn An",
      role: "CEO & Founder",
      desc: "Hơn 15 năm kinh nghiệm trong lĩnh vực bất động sản và công nghệ.",
      image: "/images/AboutUs/team-1.png"
    },
    {
      name: "Trần Thị Mai",
      role: "COO",
      desc: "Chuyên gia vận hành và phát triển hệ thống, 12 năm kinh nghiệm.",
      image: "/images/AboutUs/team-2.png"
    },
    {
      name: "Lê Hoàng Nam",
      role: "CTO",
      desc: "Chuyên gia công nghệ AI và dữ liệu lớn.",
      image: "/images/AboutUs/team-3.png"
    },
    {
      name: "Phạm Thu Hà",
      role: "CPO",
      desc: "Chuyên gia sản phẩm, tập trung vào trải nghiệm khách hàng.",
      image: "/images/AboutUs/team-4.png"
    }
  ];

  return (
    <section className="about-team">
      <div className="container">
        <div className="about-team-header">
          <span className="section-label">— ĐỘI NGŨ LÃNH ĐẠO</span>
          <h2 className="team-title">Những người dẫn đường</h2>
        </div>
        
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div className="team-card" key={index}>
              <div className="team-card-img">
                <img src={member.image} alt={member.name} />
              </div>
              <div className="team-card-info">
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p>{member.desc}</p>
                <div className="team-social">
                  <a href={`https://linkedin.com/in/${member.name.toLowerCase().replace(/ /g, '')}`} target="_blank" rel="noopener noreferrer" className="social-link"><IconLinkedin size={14} /></a>
                  <a href={`https://facebook.com/${member.name.toLowerCase().replace(/ /g, '')}`} target="_blank" rel="noopener noreferrer" className="social-link"><IconFacebook size={14} /></a>
                  <a href={`mailto:contact@homematch.com`} className="social-link"><IconMail size={14} /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
