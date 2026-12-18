import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import CollaborationContent from './components/CollaborationContent';
import './ProjectCollaboration.css';

const ProjectCollaboration = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pc-page">
      <DashboardHeader />
      <div className="pc-body">
        <DashboardSidebar />
        <CollaborationContent />
      </div>
    </div>
  );
};

export default ProjectCollaboration;
