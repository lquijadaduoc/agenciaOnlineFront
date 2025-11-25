import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const LandingLayout = ({ children }) => {
  return (
    <div>
      <Navbar />
      <div className="container">{children || <Outlet />}</div>
      <Footer />
    </div>
  );
};

export default LandingLayout;
