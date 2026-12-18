import React, { useState, useEffect, useRef, useCallback } from 'react';
import './ArchitectTabs.css';

const TAB_CONFIG = [
  { label: 'Tổng quan', sectionId: 'section-overview' },
  { label: 'Portfolio', sectionId: 'section-portfolio' },
  { label: 'Dịch vụ & Báo giá', sectionId: 'section-services' },
  { label: 'Đánh giá', sectionId: 'section-reviews' },
  { label: 'Lịch trống', sectionId: 'section-schedule' },
];

const ArchitectTabs = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const tabsRef = useRef(null);
  const indicatorRef = useRef(null);
  const isClickScrolling = useRef(false);

  // Update the sliding indicator position
  const updateIndicator = useCallback((index) => {
    if (!tabsRef.current || !indicatorRef.current) return;
    const btns = tabsRef.current.querySelectorAll('.at-tab-btn');
    const btn = btns[index];
    if (!btn) return;
    const container = tabsRef.current.querySelector('.at-container');
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    indicatorRef.current.style.left = `${btnRect.left - containerRect.left}px`;
    indicatorRef.current.style.width = `${btnRect.width}px`;
  }, []);

  // Find the scroll container (.architect-details-main)
  const getScrollContainer = useCallback(() => {
    if (!tabsRef.current) return null;
    return tabsRef.current.closest('.architect-details-main');
  }, []);

  // Scroll spy — detect which section is currently in view
  useEffect(() => {
    const scrollContainer = getScrollContainer();
    if (!scrollContainer) return;

    const handleScroll = () => {
      if (isClickScrolling.current) return;
      
      const containerTop = scrollContainer.getBoundingClientRect().top;
      const offset = 120; // tabs height + some buffer
      
      let currentIdx = 0;
      TAB_CONFIG.forEach(({ sectionId }, idx) => {
        const el = document.getElementById(sectionId);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const relativeTop = rect.top - containerTop;
        if (relativeTop <= offset) {
          currentIdx = idx;
        }
      });
      
      if (currentIdx !== activeIndex) {
        setActiveIndex(currentIdx);
        updateIndicator(currentIdx);
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [activeIndex, getScrollContainer, updateIndicator]);

  // Sticky detection
  useEffect(() => {
    const scrollContainer = getScrollContainer();
    if (!scrollContainer) return;

    const handleScroll = () => {
      if (!tabsRef.current) return;
      const rect = tabsRef.current.getBoundingClientRect();
      const containerRect = scrollContainer.getBoundingClientRect();
      setIsSticky(rect.top <= containerRect.top + 2);
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [getScrollContainer]);

  // Update indicator on resize and initial mount
  useEffect(() => {
    // Small delay to let the DOM settle
    const timer = requestAnimationFrame(() => {
      updateIndicator(activeIndex);
    });
    const handleResize = () => updateIndicator(activeIndex);
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeIndex, updateIndicator]);

  const handleTabClick = (index) => {
    setActiveIndex(index);
    updateIndicator(index);

    const sectionId = TAB_CONFIG[index].sectionId;
    const el = document.getElementById(sectionId);
    if (!el) return;

    isClickScrolling.current = true;
    
    // Uses scroll-margin-top from CSS to offset the sticky tabs
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Release scroll-spy lock after scroll completes
    let scrollTimeout;
    const scrollContainer = getScrollContainer() || window;
    const onScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isClickScrolling.current = false;
        scrollContainer.removeEventListener('scroll', onScroll);
      }, 150);
    };
    scrollContainer.addEventListener('scroll', onScroll, { passive: true });
  };

  return (
    <div className={`architect-tabs ${isSticky ? 'sticky' : ''}`} ref={tabsRef}>
      <div className="at-container">
        {TAB_CONFIG.map((tab, idx) => (
          <button
            key={idx}
            className={`at-tab-btn ${activeIndex === idx ? 'active' : ''}`}
            onClick={() => handleTabClick(idx)}
          >
            {tab.label}
          </button>
        ))}
        <span className="at-indicator" ref={indicatorRef} />
      </div>
    </div>
  );
};

export default ArchitectTabs;
