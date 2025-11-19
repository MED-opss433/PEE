import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home.jsx';
import Foods from './components/Foods.jsx';
import Recipes from './components/Recipes.jsx';
import Wellness from './components/Wellness.jsx';
import Faith from './components/Faith.jsx';
import Logbook from './components/Logbook.jsx';
import Reminders from './components/Reminders.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/foods" element={<Foods />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/wellness" element={<Wellness />} />
      <Route path="/faith" element={<Faith />} />
      <Route path="/logbook" element={<Logbook />} />
      <Route path="/reminders" element={<Reminders />} />
    </Routes>
  );
}
