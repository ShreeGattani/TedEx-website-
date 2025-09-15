import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Speakers from '../pages/Speakers';
import Schedule from '../pages/Schedule';
import Tickets from '../pages/Tickets';
import Sponsors from '../pages/Sponsors';
import Team from '../pages/Team';
import Contact from '../pages/Contact';
import FAQ from '../pages/FAQ';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/speakers" element={<Speakers />} />
      <Route path="/schedule" element={<Schedule />} />
      <Route path="/tickets" element={<Tickets />} />
      <Route path="/sponsors" element={<Sponsors />} />
      <Route path="/team" element={<Team />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/faq" element={<FAQ />} />
    </Routes>
  );
};

export default AppRoutes;