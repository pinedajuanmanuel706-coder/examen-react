
import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `nav-link px-3 py-2 text-sm font-medium ${isActive ? "text-amber-400" : "hover:text-amber-400"}`;

  return (
    <nav className="urban-gradient text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold tracking-wider">URBAN THREADS</Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <NavLink to="/" className={navClass}>Inicio</NavLink>
              <NavLink to="/products" className={navClass}>Productos</NavLink>
              <NavLink to="/contact" className={navClass}>Contacto</NavLink>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="text-white hover:text-amber-400 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <Link to="/" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-left">Inicio</Link>
              <Link to="/products" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-left">Productos</Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="px-3 py-2 text-left">Contacto</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
