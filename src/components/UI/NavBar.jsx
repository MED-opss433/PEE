import React from 'react';
import { NavLink } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="nav">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/foods">Foods</NavLink>
      <NavLink to="/recipes">Recipes</NavLink>
      <NavLink to="/wellness">Herbal & Wellness</NavLink>
      <NavLink to="/faith">Faith</NavLink>
      <NavLink to="/logbook">Logbook</NavLink>
      <NavLink to="/reminders">Reminders</NavLink>
    </nav>
  );
}
