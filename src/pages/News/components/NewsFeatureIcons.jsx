import React from 'react';

// 1. Thông tin chính xác (Clipboard Check)
export const IconClipboardCheck = (props) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    <path d="M9 14l2 2 4-4" />
  </svg>
);

// 2. Kiến thức chuyên sâu (Brain/Head)
export const IconHeadGear = (props) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9.5 2c-1.38 0-2.5 1.12-2.5 2.5v1.83l-1.58.53a2.5 2.5 0 0 0-1.58 3.16l1.24 3.73a2.5 2.5 0 0 0 2.37 1.71h.55v4.04a2.5 2.5 0 0 0 2.5 2.5h3.01a2.5 2.5 0 0 0 2.5-2.5v-4.04h.55a2.5 2.5 0 0 0 2.37-1.71l1.24-3.73a2.5 2.5 0 0 0-1.58-3.16l-1.58-.53V4.5C18 3.12 16.88 2 15.5 2h-6z" />
    <path d="M9.5 10a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0z" />
    <path d="M12 2v5.5" />
    <path d="M12 12.5V22" />
  </svg>
);

// 3. Xu hướng mới nhất (Ribbon/Trend)
export const IconTrendNodes = (props) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 22L12 14L16 18L23 11" />
    <path d="M17 11h6v6" />
    <circle cx="4" cy="22" r="1.5" />
    <circle cx="12" cy="14" r="1.5" />
    <circle cx="16" cy="18" r="1.5" />
    <circle cx="9" cy="8" r="4" />
    <path d="M11.83 10.83L14 13" />
  </svg>
);



// 4. Ứng dụng thực tế (Shield Check)
export const IconShieldCheckCustom = (props) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);
