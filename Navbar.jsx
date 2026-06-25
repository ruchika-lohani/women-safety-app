import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from '../context/AuthContext';
import { User, LogIn } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="bg-rose-50/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-pink-700">
          SafeSpace
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <ul className="flex gap-6 text-gray-700 font-medium text-sm">
            <li>
              <Link to="/" className="hover:text-pink-700">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-pink-700">
                About
              </Link>
            </li>
            <li>
              <Link to="/team" className="hover:text-pink-700">
                Team
              </Link>
            </li>
            
            <li>
              <Link to="/support" className="hover:text-pink-700">
                Support
              </Link>
            </li>
          </ul>

          {user ? (
            <Link
              to="/dashboard"
              className="flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition"
            >
              <User className="w-4 h-4" />
              Dashboard
            </Link>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
          )}
        </div>

        <div className="md:hidden">
          <button
            className="text-pink-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="absolute top-full left-0 right-0 bg-rose-50/95 backdrop-blur-sm shadow-lg md:hidden">
            <ul className="px-4 py-2 text-gray-700 font-medium">
              <li>
                <Link to="/" className="block py-2 hover:text-pink-700">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="block py-2 hover:text-pink-700">
                  About
                </Link>
              </li>
              <li>
                <Link to="/team" className="block py-2 hover:text-pink-700">
                  Team
                </Link>
              </li>
              <li>
                <Link to="/support" className="block py-2 hover:text-pink-700">
                  Support
                </Link>
              </li>
              
              <li className="mt-2">
                {user ? (
                  <Link
                    to="/dashboard"
                    className="block w-full text-center bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    className="block w-full text-center bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition"
                  >
                    Login
                  </Link>
                )}
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
