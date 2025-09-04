import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserCircleIcon } from '../assets/icons/index.jsx';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
      onLogout();
      navigate('/');
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-teal-600 cursor-pointer">FundNest</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/create" className="hidden sm:block bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition duration-300 text-sm">Start a Campaign</Link>
            {user ? (
              <>
                <Link to="/dashboard" title="Dashboard">
                    <UserCircleIcon />
                </Link>
                <button onClick={handleLogoutClick} className="text-sm text-gray-600 hover:text-teal-600">Log out</button>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="text-sm font-semibold text-gray-700 hover:text-teal-600">Log in</Link>
                <Link to="/signup" className="bg-gray-800 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-700 transition duration-300 text-sm">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;