import React from 'react';
import Hero from '../../features/Hero/Hero';
import Services from '../../features/Services/Services';
import FeaturedProjects from '../../features/FeaturedProjects/FeaturedProjects';
import PopularDesigns from '../../features/PopularDesigns/PopularDesigns';
import AIAdvisor from '../../features/AIAdvisor/AIAdvisor';
import Stats from '../../features/Stats/Stats';
import News from '../../features/News/News';

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <FeaturedProjects />
      <PopularDesigns />
      <AIAdvisor />
      <Stats />
      <News />
    </>
  );
};

export default Home;
