import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import ExploreSidebar from '../ExploreArea/components/ExploreSidebar';
import ConsultationHero from './components/ConsultationHero';
import ConsultationCalendar from './components/ConsultationCalendar';
import AppointmentList from './components/AppointmentList';
import QuickBooking from './components/QuickBooking';
import AIAssistantPromo from './components/AIAssistantPromo';
import ConsultationDetail from './components/ConsultationDetail';
import ConsultationTools from './components/ConsultationTools';
import SupportContact from './components/SupportContact';
import ConsultationHistory from './components/ConsultationHistory';
import ConsultationRoadmap from './components/ConsultationRoadmap';
import ConsultationRating from './components/ConsultationRating';
import ConsultationBottomPromo from './components/ConsultationBottomPromo';
import './ConsultationManagement.css';

const ConsultationManagement = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="cm-page">
      <DashboardHeader />
      <div className="cm-body">
        <ExploreSidebar />
        <main className="cm-main">
          <div className="cm-content-wrapper">
            <ConsultationHero />
            
            <div className="cm-grid-container">
              {/* Row 1: Calendar | Appointment List | Quick Booking */}
              <div className="cm-row-1">
                <div className="cm-col-left">
                  <ConsultationCalendar />
                </div>
                <div className="cm-col-center">
                  <AppointmentList />
                </div>
                <div className="cm-col-right">
                  <QuickBooking />
                  <AIAssistantPromo />
                </div>
              </div>

              {/* Row 2: Consultation Detail | Tools & Support */}
              <div className="cm-row-2">
                <div className="cm-col-main">
                  <ConsultationDetail />
                </div>
                <div className="cm-col-side">
                  <ConsultationTools />
                  <SupportContact />
                </div>
              </div>

              {/* Row 3: History | Roadmap | Rating */}
              <div className="cm-row-3">
                <div className="cm-col-left-3">
                  <ConsultationHistory />
                </div>
                <div className="cm-col-center-3">
                  <ConsultationRoadmap />
                </div>
                <div className="cm-col-right-3">
                  <ConsultationRating />
                </div>
              </div>
            </div>

            <ConsultationBottomPromo />
          </div>
        </main>
      </div>
    </div>
  );
};

export default ConsultationManagement;
