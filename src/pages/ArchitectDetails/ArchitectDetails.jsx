import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useArchitects } from '../../context/ArchitectsContext';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import ExploreSidebar from '../ExploreArea/components/ExploreSidebar';
import ArchitectHero from './components/ArchitectHero';
import ArchitectTabs from './components/ArchitectTabs';
import AboutArchitect from './components/AboutArchitect';
import FeaturedProjects from './components/FeaturedProjects';
import CustomerReviews from './components/CustomerReviews';
import ServicesSection from './components/ServicesSection';
import ScheduleSection from './components/ScheduleSection';
import WorkingAreaMap from './components/WorkingAreaMap';
import ContactInfo from './components/ContactInfo';
import OverallRating from './components/OverallRating';
import DesignStyles from './components/DesignStyles';
import PricingServices from './components/PricingServices';
import AskQuestionPromo from './components/AskQuestionPromo';
import IntroVideo from './components/IntroVideo';
import BottomPromo from './components/BottomPromo';
import './ArchitectDetails.css';

const ArchitectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { architects } = useArchitects();
  const [architect, setArchitect] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    const found = architects.find(a => 
      a.id?.toString() === id?.toString() || 
      a.backendId?.toString() === id?.toString() ||
      a.id?.toString() === `arc_00${id}` ||
      a.slug === id
    );

    if (found) {
      setArchitect(found);
      setLoading(false);
      return;
    }

    // Nếu chưa có trong context, fetch trực tiếp từ API backend
    const fetchDirect = async () => {
      try {
        const cleanId = id.replace(/\D/g, '') || id;
        const res = await fetch(`http://localhost:5000/api/v1/architects/${cleanId}`);
        if (res.ok) {
          const data = await res.json();
          const arc = data.data;
          setArchitect({
            id: `arc_00${arc.ArchitectId}`,
            backendId: arc.ArchitectId,
            slug: `kts-${arc.ArchitectId}`,
            name: arc.Name,
            title: arc.Title || 'Kiến trúc sư',
            verified: arc.Verified !== undefined ? !!arc.Verified : true,
            rating: arc.Rating ? Number(arc.Rating) : 5.0,
            reviews: arc.Reviews || arc.ReviewCount || 0,
            reviewCount: arc.Reviews || arc.ReviewCount || 0,
            projects: arc.Projects || arc.ProjectsCount || 0,
            projectsCount: arc.Projects || arc.ProjectsCount || 0,
            experience: arc.Experience || `${arc.ExperienceYears || 5} năm`,
            experienceYears: arc.ExperienceYears || 5,
            avatar: arc.Avatar || '/avatars/arch1.png',
            coverImage: arc.CoverImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
            location: {
              city: arc.City || (arc.Location || 'TP. Hồ Chí Minh'),
              district: arc.District || ''
            },
            company: arc.Company || '',
            about: arc.Bio || 'Kiến trúc sư chuyên nghiệp tại HomeMatch.',
            bio: arc.Bio || 'Kiến trúc sư chuyên nghiệp tại HomeMatch.',
            specialties: Array.isArray(arc.Specialties) ? arc.Specialties : (arc.Specialties ? [arc.Specialties] : []),
            styles: Array.isArray(arc.Styles) ? arc.Styles : (arc.Styles ? [arc.Styles] : []),
            services: Array.isArray(arc.Services) ? arc.Services : [],
            consultationPrice: arc.ConsultationPrice || 500000,
            startingPrice: arc.StartingPrice || 100000000,
            languages: Array.isArray(arc.Languages) ? arc.Languages : ['Tiếng Việt'],
            availability: arc.Availability || 'Available',
            socialLinks: typeof arc.SocialLinks === 'object' && arc.SocialLinks ? arc.SocialLinks : {},
            contact: { phone: arc.Phone || '', email: arc.Email || '' }
          });
        } else {
          setArchitect(null);
        }
      } catch (err) {
        console.error('Lỗi tải chi tiết KTS:', err);
        setArchitect(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDirect();
  }, [id, architects]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="spinner" style={{ width: '40px', height: '40px', border: '3px solid #f3f3f3', borderTop: '3px solid #3B82F6', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!architect) {
    return (
      <div style={{ padding: '100px 20px', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ fontSize: '24px', color: '#0F172A', marginBottom: '16px' }}>Không tìm thấy kiến trúc sư</h2>
        <p style={{ color: '#64748B', marginBottom: '24px' }}>Kiến trúc sư bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ.</p>
        <button 
          onClick={() => navigate('/kien-truc-su')} 
          style={{ padding: '10px 20px', background: '#3B82F6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          ← Quay lại danh sách Kiến trúc sư
        </button>
      </div>
    );
  }

  return (
    <div className="architect-details-page">
      <DashboardHeader />
      <div className="architect-details-body">
        <ExploreSidebar />
        <main className="architect-details-main">
          <div className="ad-content-wrapper">
            <ArchitectHero architect={architect} />
            <ArchitectTabs architect={architect} />
            
            <div className="ad-content-inner">
              <div className="ad-grid-container">
                <div className="ad-main-col">
                  <div id="section-overview">
                    <AboutArchitect architect={architect} />
                  </div>
                  <div id="section-portfolio">
                    <FeaturedProjects architect={architect} />
                  </div>
                  <div id="section-services">
                    <ServicesSection architect={architect} />
                  </div>
                  <div id="section-reviews">
                    <CustomerReviews architect={architect} />
                  </div>
                  <div id="section-schedule">
                    <ScheduleSection architect={architect} />
                  </div>
                  <WorkingAreaMap architect={architect} />
                </div>
                <div className="ad-side-col">
                  <ContactInfo architect={architect} />
                  <OverallRating architect={architect} />
                  <DesignStyles architect={architect} />
                  <PricingServices architect={architect} />
                  <AskQuestionPromo architect={architect} />
                  <IntroVideo architect={architect} />
                </div>
              </div>
            </div>

            <BottomPromo architect={architect} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ArchitectDetails;
