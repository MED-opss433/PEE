import React from 'react';
import { NavLink } from 'react-router-dom';
import AppRoutes from './router.jsx';
import NavBar from './components/NavBar.jsx';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <NavLink to="/" className="brand">Medicia</NavLink>
        <NavBar />
      </header>
      <main className="app-main">
        <AppRoutes />
      </main>
      <footer className="app-footer">
        <small>Made with care by Med • Install from browser menu to use offline</small>
      </footer>
    </div>
  );
}
