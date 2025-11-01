import React from 'react';
import { Link } from 'react-router-dom';
import "../styles/navbar.css";
export default function Navbar() {
  return (
    <div>
      <ul>
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/weather">Meteo</Link></li>
        <li><Link to="/about">A propos</Link></li>
        <li><Link to="/login">S'authentifier</Link></li>
      </ul>
    </div>
  );
}
