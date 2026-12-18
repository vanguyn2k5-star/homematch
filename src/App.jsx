import React from 'react';
import { BrowserRouter, Routes, Route, useLocation, Outlet, Navigate } from 'react-router-dom';
import { ArchitectsProvider } from './context/ArchitectsContext';
import { ArticlesProvider } from './context/ArticlesContext';
import { FindMyHomeProvider } from './context/FindMyHomeContext';
import { MessagesProvider } from './context/MessagesContext';
import { ConsultationsProvider } from './context/ConsultationsContext';
import { SettingsProvider } from './context/SettingsContext';
import { TranslationProvider } from './context/TranslationContext';
import Header from './features/Header/Header';
import Footer from './features/Footer/Footer';
import Home from './pages/Home/Home';
import BuyHouse from './pages/BuyHouse/BuyHouse';
import BuyLand from './pages/BuyLand/BuyLand';
import Design from './pages/Design/Design';
import Prediction from './pages/Prediction/Prediction';
import Architects from './pages/Architects/Architects';
import ArchitectDetails from './pages/ArchitectDetails/ArchitectDetails';
import News from './pages/News/News';
import AboutUs from './pages/AboutUs/AboutUs';
import DesignDetails from './pages/DesignDetails/DesignDetails';
import DesignCustomization from './pages/DesignCustomization/DesignCustomization';
import RealEstateMarket from './pages/RealEstateMarket/RealEstateMarket';
import AIHomeAdvisor from './pages/AIHomeAdvisor/AIHomeAdvisor';
import FindMyHome from './pages/FindMyHome/FindMyHome';
import DesignComparison from './pages/DesignComparison/DesignComparison';
import PropertyDetails from './pages/PropertyDetails/PropertyDetails';
import LandDetails from './pages/LandDetails/LandDetails';
import PropertyMap from './pages/PropertyMap/PropertyMap';
import DesignConsultation from './pages/DesignConsultation/DesignConsultation';
import ConstructionEstimate from './pages/ConstructionEstimate/ConstructionEstimate';
import AreaPredictionDetails from './pages/AreaPredictionDetails/AreaPredictionDetails';
import SearchResults from './pages/SearchResults/SearchResults';
import ExploreArea from './pages/ExploreArea/ExploreArea';
import AreaDetails from './pages/AreaDetails/AreaDetails';
import PersonalizedResults from './pages/PersonalizedResults/PersonalizedResults';
import ConsultationManagement from './pages/ConsultationManagement/ConsultationManagement';
import MyJourney from './pages/MyJourney/MyJourney';
import Dashboard from './pages/Dashboard/Dashboard';
import MyHome from './pages/MyHome/MyHome';
import MyHomeDetail from './pages/MyHome/MyHomeDetail';
import MyProjects from './pages/MyProjects/MyProjects';
import MyProjectDetail from './pages/MyProjects/MyProjectDetail';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';
import CheckoutSuccess from './pages/CheckoutSuccess/CheckoutSuccess';
import CheckoutFailure from './pages/CheckoutFailure/CheckoutFailure';
import NewsDetails from './pages/NewsDetails/NewsDetails';
import Login from './pages/Login/Login';
import Orders from './pages/Orders/Orders';
import OrderDetails from './pages/OrderDetails/OrderDetails';
import Messages from './pages/Messages/Messages';
import Notifications from './pages/Notifications/Notifications';
import Favorites from './pages/Favorites/Favorites';
import RecentlyViewed from './pages/RecentlyViewed/RecentlyViewed';
import FollowedArchitects from './pages/FollowedArchitects/FollowedArchitects';
import Profile from './pages/Profile/Profile';
import Settings from './pages/Settings/Settings';
import HelpCenter from './pages/HelpCenter/HelpCenter';
import Wallet from './pages/Wallet/Wallet';
import ProjectManagement from './pages/ProjectManagement/ProjectManagement';
import ProjectCollaboration from './pages/ProjectCollaboration/ProjectCollaboration';
import AIChatWidget from './components/AIChatWidget/AIChatWidget';
import AdminLayout from './layouts/AdminLayout/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminUsers from './pages/Admin/AdminUsers';
import AdminRoles from './pages/Admin/AdminRoles';
import AdminSettings from './pages/Admin/AdminSettings';
import AdminProperties from './pages/Admin/AdminProperties';
import AdminLands from './pages/Admin/AdminLands';
import AdminDesigns from './pages/Admin/AdminDesigns';
import AdminArchitects from './pages/Admin/AdminArchitects';
import AdminOrders from './pages/Admin/AdminOrders';
import AdminPayments from './pages/Admin/AdminPayments';
import AdminConsultations from './pages/Admin/AdminConsultations';
import AdminProjects from './pages/Admin/AdminProjects';
import AdminMessages from './pages/Admin/AdminMessages';
import AdminSupport from './pages/Admin/AdminSupport';
import AdminReviews from './pages/Admin/AdminReviews';
import AdminArticles from './pages/Admin/AdminArticles';
import AdminPredictions from './pages/Admin/AdminPredictions';
import AdminAI from './pages/Admin/AdminAI';
import AdminNotifications from './pages/Admin/AdminNotifications';
import AdminReports from './pages/Admin/AdminReports';
import AdminAuditLogs from './pages/Admin/AdminAuditLogs';
import AdminLogin from './pages/Admin/AdminLogin';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
};

const MainLayout = () => {
  return (
    <div className="app">
      <Header />
      <ErrorBoundary>
        <Outlet />
      </ErrorBoundary>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ArticlesProvider>
      <ArchitectsProvider>
        <MessagesProvider>
          <ConsultationsProvider>
            <BrowserRouter>
              <ScrollToTop />
              <FindMyHomeProvider>
                <SettingsProvider>
                  <TranslationProvider>
                    <Routes>
                      <Route path="/admin/login" element={<AdminLogin />} />{/* Admin Routes */}
                      <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<AdminDashboard />} />
                        <Route path="users" element={<AdminUsers />} />
                        <Route path="roles" element={<AdminRoles />} />
                        <Route path="settings" element={<AdminSettings />} />
                        <Route path="properties" element={<AdminProperties />} />
                        <Route path="lands" element={<AdminLands />} />
                        <Route path="designs" element={<AdminDesigns />} />
                        <Route path="architects" element={<AdminArchitects />} />
                        <Route path="orders" element={<AdminOrders />} />
                        <Route path="payments" element={<AdminPayments />} />
                        <Route path="consultations/*" element={<AdminConsultations />} />
                        <Route path="projects" element={<AdminProjects />} />
                        <Route path="messages" element={<AdminMessages />} />
                        <Route path="support" element={<AdminSupport />} />
                        <Route path="reviews" element={<AdminReviews />} />
                        <Route path="articles" element={<AdminArticles />} />
                        <Route path="predictions" element={<AdminPredictions />} />
                        <Route path="ai" element={<AdminAI />} />
                        <Route path="notifications" element={<AdminNotifications />} />
                        <Route path="reports" element={<AdminReports />} />
                        <Route path="audit-logs" element={<AdminAuditLogs />} />
                      </Route>

                      {/* Standalone pages - no Header/Footer */}
                      <Route path="/dang-nhap" element={<Login defaultTab="login" />} />
                      <Route path="/dang-ky" element={<Login defaultTab="register" />} />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/my-home" element={<MyHome />} />
                      <Route path="/my-home/:id" element={<MyHomeDetail />} />
                      <Route path="/my-projects" element={<MyProjects />} />
                      <Route path="/my-projects/:id" element={<MyProjectDetail />} />
                      <Route path="/gio-hang" element={<Cart />} />
                      <Route path="/thanh-toan" element={<Checkout />} />
                      <Route path="/thanh-toan-thanh-cong" element={<CheckoutSuccess />} />
                      <Route path="/thanh-toan-that-bai" element={<CheckoutFailure />} />
                      <Route path="/dashboard/don-mua-dich-vu" element={<Orders />} />
                      <Route path="/dashboard/don-mua-dich-vu/:id" element={<OrderDetails />} />
                      <Route path="/dashboard/vi-giao-dich" element={<Wallet />} />
                      <Route path="/dashboard/quan-ly-du-an" element={<ProjectManagement />} />
                      <Route path="/dashboard/cong-tac-du-an" element={<ProjectCollaboration />} />
                      <Route path="/dashboard/tin-nhan" element={<Messages />} />
                      <Route path="/dashboard/thong-bao" element={<Notifications />} />
                      <Route path="/dashboard/yeu-thich" element={<Favorites />} />
                      <Route path="/dashboard/da-xem-gan-day" element={<RecentlyViewed />} />
                      <Route path="/dashboard/kts-theo-doi" element={<FollowedArchitects />} />
                      <Route path="/dashboard/ho-so" element={<Profile />} />
                      <Route path="/dashboard/cai-dat/*" element={<Settings />} />
                      <Route path="/dashboard/tro-giup" element={<HelpCenter />} />
                      <Route path="/kham-pha-khu-vuc" element={<ExploreArea />} />
                      <Route path="/kham-pha-khu-vuc/:id" element={<AreaDetails />} />
                      <Route path="/ket-qua-goi-y" element={<PersonalizedResults />} />
                      <Route path="/kien-truc-su/:id" element={<ArchitectDetails />} />
                      <Route path="/quan-ly-tu-van" element={<ConsultationManagement />} />
                      {/* Main pages with Header/Footer via MainLayout */}
                      <Route element={<MainLayout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/mua-nha" element={<BuyHouse />} />
                        <Route path="/chi-tiet-nha/:id" element={<PropertyDetails />} />
                        <Route path="/mua-nha/:id" element={<PropertyDetails />} />
                        <Route path="/mua-dat" element={<BuyLand />} />
                        <Route path="/mua-dat/:id" element={<LandDetails />} />
                        <Route path="/chi-tiet-dat/:id" element={<LandDetails />} />
                        <Route path="/ban-do" element={<PropertyMap />} />
                        <Route path="/thiet-ke" element={<Design />} />
                        <Route path="/thiet-ke/:id" element={<DesignDetails />} />
                        <Route path="/chi-tiet-thiet-ke/:id" element={<DesignDetails />} />
                        <Route path="/yeu-cau-tu-van" element={<DesignConsultation />} />
                        <Route path="/thiet-ke/:id/tuy-chinh" element={<DesignCustomization />} />
                        <Route path="/chi-tiet-thiet-ke/:id/tuy-chinh" element={<DesignCustomization />} />
                        <Route path="/chi-tiet-dat/:id" element={<LandDetails />} />
                        <Route path="/chi-tiet-kien-truc-su/:id" element={<ArchitectDetails />} />
                        <Route path="/du-doan" element={<Prediction />} />
                        <Route path="/du-doan/xay-nha" element={<ConstructionEstimate />} />
                        <Route path="/du-toan" element={<ConstructionEstimate />} />
                        <Route path="/du-toan/xay-nha" element={<ConstructionEstimate />} />
                        <Route path="/chi-tiet-du-doan/:id" element={<AreaPredictionDetails />} />
                        <Route path="/du-doan/thi-truong-bat-dong-san" element={<RealEstateMarket />} />
                        <Route path="/kien-truc-su" element={<Architects />} />
                        <Route path="/tin-tuc" element={<News />} />
                        <Route path="/chi-tiet-bai-viet/:articleId" element={<NewsDetails />} />
                        <Route path="/ve-chung-toi" element={<AboutUs />} />
                        <Route path="/ai-home-advisor" element={<AIHomeAdvisor />} />
                        <Route path="/find-my-home" element={<FindMyHome />} />
                        <Route path="/so-sanh-thiet-ke" element={<DesignComparison />} />
                        <Route path="/so-sanh" element={<DesignComparison />} />
                        <Route path="/so-sanh-bat-dong-san" element={<DesignComparison />} />
                        <Route path="/tim-kiem" element={<SearchResults />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Route>
                    </Routes>
                    <AIChatWidget />
                  </TranslationProvider>
                </SettingsProvider>
              </FindMyHomeProvider>
            </BrowserRouter>
          </ConsultationsProvider>
        </MessagesProvider>
      </ArchitectsProvider>
    </ArticlesProvider>
  );
}

export default App;
