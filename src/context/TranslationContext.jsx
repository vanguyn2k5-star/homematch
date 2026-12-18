import React, { createContext, useContext, useCallback } from 'react';
import { useSettings } from './SettingsContext';

const TranslationContext = createContext();

export const useTranslation = () => useContext(TranslationContext);

const viToEn = {
  // Navigation & Common
  "Trang chủ": "Home",
  "Mua nhà": "Buy House",
  "Mua đất": "Buy Land",
  "Thiết kế": "Design",
  "Dự đoán": "Prediction",
  "Tin tức": "News",
  "Kiến trúc sư": "Architects",
  "Về chúng tôi": "About Us",
  "Đăng nhập": "Log in",
  "Đăng ký": "Sign up",
  "Đăng xuất": "Log out",

  // Dashboard Sidebar
  "Tổng quan": "Overview",
  "My Home": "My Home",
  "Khám phá khu vực": "Explore Area",
  "Dự án của tôi": "My Projects",
  "Yêu cầu tư vấn": "Consultations",
  "Tin nhắn": "Messages",
  "Thông báo": "Notifications",
  "Yêu thích": "Favorites",
  "Đã xem gần đây": "Recently Viewed",
  "Giỏ hàng": "Cart",
  "Đơn mua & Dịch vụ": "Orders & Services",
  "Hồ sơ cá nhân": "Profile",
  "Cài đặt": "Settings",
  "Chia sẻ & Cộng tác dự án": "Collaboration",
  "Trung tâm hỗ trợ": "Help Center",

  // Settings Nav
  "Tài khoản": "Account",
  "Hồ sơ": "Profile",
  "Bảo mật": "Security",
  "Quyền riêng tư": "Privacy",
  "Giao diện": "Appearance",
  "Ngôn ngữ & Khu vực": "Language & Region",
  "Thanh toán": "Payments",
  "Địa chỉ": "Addresses",
  "Tài khoản liên kết": "Linked Accounts",
  "Thiết bị & Phiên": "Devices & Sessions",
  "Dữ liệu": "Data",
  "Xóa tài khoản": "Delete Account",

  // Settings Details
  "Quản lý thông tin tài khoản và tùy chỉnh trải nghiệm của bạn": "Manage your account settings and customize your experience",
  "Tùy chỉnh ngôn ngữ, múi giờ và đơn vị hiển thị": "Customize your language, timezone and display units",
  "Ngôn ngữ": "Language",
  "Ngôn ngữ hiển thị": "Display Language",
  "Ngôn ngữ giao diện HomeMatch": "HomeMatch interface language",
  "Khu vực & Múi giờ": "Region & Timezone",
  "Múi giờ": "Timezone",
  "Ảnh hưởng đến lịch tư vấn và thời gian hiển thị": "Affects consultation schedules and displayed times",
  "Đơn vị": "Units",
  "Đơn vị tiền tệ": "Currency Unit",
  "Đơn vị tiền hiển thị trên toàn bộ website": "Currency displayed across the website",
  "Đơn vị diện tích": "Area Unit",
  "Đơn vị đo diện tích nhà đất": "Property area measurement unit",
  "Việt Nam (UTC+7)": "Vietnam (UTC+7)",
  "Chế độ hiển thị": "Display Mode",
  "Sáng": "Light",
  "Tối": "Dark",
  "Theo hệ thống": "System",
  "Đổi mật khẩu": "Change Password",
  "Lưu": "Save",
  "Hủy": "Cancel",
  "Thêm địa chỉ mới": "Add new address",
  "Liên kết": "Connect",
  "Đang lưu...": "Saving...",
  "Mặc định": "Default"
};

export const TranslationProvider = ({ children }) => {
  const { interfacePrefs } = useSettings();
  
  const t = useCallback((text) => {
    if (!text) return text;
    // If language is English and we have a translation, use it
    if (interfacePrefs?.language === 'English' && viToEn[text]) {
      return viToEn[text];
    }
    return text;
  }, [interfacePrefs?.language]);

  return (
    <TranslationContext.Provider value={{ t, lang: interfacePrefs?.language || 'Tiếng Việt' }}>
      {children}
    </TranslationContext.Provider>
  );
};
