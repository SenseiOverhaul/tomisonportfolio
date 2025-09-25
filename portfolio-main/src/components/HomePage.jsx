import React from 'react';
import Navbar from './navbar';
import Hero from './hero';
import WorkSection from './worksection';
import Testimonial from './testimonial';
import Footer from './footer';

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <WorkSection />
      <Testimonial />
      <Footer />
    </div>
  );
};

export default HomePage;