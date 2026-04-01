import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../stylesheet/components/Header.css';
import Button from './Button';
import UserProfile from './UserProfile';

const Header: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };
  
  const handleSignup = () => {
    navigate("/signup");
  };
  
  const handleMyArea = () => {
    navigate("/my-area");
  };

  const handleServices = () => {
    navigate("/connect");
  };

  const handleExplore = () => {
    navigate("/explore");
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <header className="site-header">
      {window.location.pathname !== '/' &&
        <button className="return-button" onClick={handleBack}>
          <svg width="24" height="24" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="12" fill="black" />
            <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      }
      {window.location.pathname !== '/profile' &&
        <UserProfile />
      }
      <div className="navigation-links"/>
      {window.location.pathname === '/' &&
        <div className="header-buttons">
          <Button label="Login" onClick={handleLogin} />
          <Button label="Signup" onClick={handleSignup} />
        </div>
      }
      {window.location.pathname !== '/' &&
        <div className="header-buttons">
          <Button label="My Area's" onClick={handleMyArea} />
          <Button label="Services" onClick={handleServices} />
          {window.location.pathname !== '/explore' &&
          <Button label="Explore" onClick={handleExplore} />
          }
        </div>
        }
    </header>
  );
};

export default Header;
