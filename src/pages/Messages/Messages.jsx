import React, { useEffect } from 'react';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';
import DashboardSidebar from '../Dashboard/components/DashboardSidebar';
import MessagesList from './components/MessagesList';
import ChatArea from './components/ChatArea';
import MessageDetails from './components/MessageDetails';
import { useMessagesContext } from '../../context/MessagesContext';
import './Messages.css';

const Messages = () => {
  const { showDetails, activeConversationId } = useMessagesContext();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="messages-page">
      <DashboardHeader />
      
      <div className={`messages-body ${activeConversationId ? 'has-active-chat' : 'no-active-chat'}`}>
        <DashboardSidebar />
        <MessagesList />
        <ChatArea />
        {showDetails && <MessageDetails />}
      </div>
    </div>
  );
};

export default Messages;
