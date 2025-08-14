import { useState } from 'react';
import './navbar.css';

function Navbar({ currentPage, setCurrentPage, theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>FinTrack</h1>
          <span className="brand-tagline">Your Personal Finance Manager</span>
        </div>

        <nav className="navbar-nav">
          <ul className="nav-list desktop-nav">
            <li className="nav-item">
              <button 
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => handleNavigation('home')}
                aria-current={currentPage === 'home' ? 'page' : undefined}
              >
                Home
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                onClick={() => handleNavigation('dashboard')}
                aria-current={currentPage === 'dashboard' ? 'page' : undefined}
              >
                Dashboard
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${currentPage === 'add-transaction' ? 'active' : ''}`}
                onClick={() => handleNavigation('add-transaction')}
                aria-current={currentPage === 'add-transaction' ? 'page' : undefined}
              >
                Add Transaction
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${currentPage === 'reports' ? 'active' : ''}`}
                onClick={() => handleNavigation('reports')}
                aria-current={currentPage === 'reports' ? 'page' : undefined}
              >
                Reports
              </button>
            </li>
          </ul>

          <div className="nav-controls">
            <button 
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? 'Dark' : 'Light'}
            </button>
            
            <button 
              className="hamburger-menu"
              onClick={toggleMenu}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>
        </nav>

        <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
          <ul className="mobile-nav-list">
            <li className="mobile-nav-item">
              <button 
                className={`mobile-nav-link ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => handleNavigation('home')}
                aria-current={currentPage === 'home' ? 'page' : undefined}
              >
                Home
              </button>
            </li>
            <li className="mobile-nav-item">
              <button 
                className={`mobile-nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                onClick={() => handleNavigation('dashboard')}
                aria-current={currentPage === 'dashboard' ? 'page' : undefined}
              >
                Dashboard
              </button>
            </li>
            <li className="mobile-nav-item">
              <button 
                className={`mobile-nav-link ${currentPage === 'add-transaction' ? 'active' : ''}`}
                onClick={() => handleNavigation('add-transaction')}
                aria-current={currentPage === 'add-transaction' ? 'page' : undefined}
              >
                Add Transaction
              </button>
            </li>
            <li className="mobile-nav-item">
              <button 
                className={`mobile-nav-link ${currentPage === 'reports' ? 'active' : ''}`}
                onClick={() => handleNavigation('reports')}
                aria-current={currentPage === 'reports' ? 'page' : undefined}
              >
                Reports
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default Navbar;