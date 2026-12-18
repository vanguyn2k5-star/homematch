import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import ProjectContent from './components/ProjectContent';
import './ProjectManagement.css';

const ProjectManagement = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pmt-page">
      <DashboardHeader />
      <div className="pmt-body">
        <DashboardSidebar />
        <ProjectContent />
      </div>
    </div>
  );
};

export default ProjectManagement;
