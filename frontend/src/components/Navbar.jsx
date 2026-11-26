import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Stethoscope, Activity, Clock, LogIn, UserPlus, LogOut } from 'lucide-react';

export default function Navbar({ token, onLogout }) {
  return (
    <header>
      <div className="logo">
        <HeartPulse size={28} /> CareRoute
      </div>
      {token ? (
        <nav>
          <Link to="/"><Stethoscope size={16} style={{verticalAlign: 'text-bottom', marginRight: 4}}/> Symptoms</Link>
          <Link to="/routine"><Activity size={16} style={{verticalAlign: 'text-bottom', marginRight: 4}}/> Routine</Link>
          <Link to="/history"><Clock size={16} style={{verticalAlign: 'text-bottom', marginRight: 4}}/> History</Link>
          <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); }} style={{color: '#f43f5e'}}>
            <LogOut size={16} style={{verticalAlign: 'text-bottom', marginRight: 4}}/> Logout
          </a>
        </nav>
      ) : (
        <nav>
          <Link to="/login"><LogIn size={16} style={{verticalAlign: 'text-bottom', marginRight: 4}}/> Login</Link>
          <Link to="/register"><UserPlus size={16} style={{verticalAlign: 'text-bottom', marginRight: 4}}/> Register</Link>
        </nav>
      )}
    </header>
  );
}
