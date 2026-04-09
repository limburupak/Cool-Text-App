import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <nav className="navbar">
      {/* Brand */}
      <Link className="navbar__brand" to="/">
        <div className="navbar__logo">
          <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="3.5" width="12" height="1.5" rx="0.75" />
            <rect x="2" y="7.25" width="8" height="1.5" rx="0.75" />
            <rect x="2" y="11" width="10" height="1.5" rx="0.75" />
          </svg>
        </div>
        <span className="navbar__name">{props.title}</span>
      </Link>

      {/* Nav links */}
      <nav className="navbar__nav">
        <Link className="navbar__link navbar__link--active" to="/">Home</Link>
        <Link className="navbar__link" to="/about">{props.aboutText}</Link>
      </nav>

      {/* Right side */}
      <div className="navbar__right">
        <div className="navbar__search">
          <span className="navbar__search-icon">⌕</span>
          <input type="text" placeholder="Search..." />
        </div>
        <div className="navbar__toggle">
          <span className="navbar__toggle-label">
            {props.mode === 'dark' ? 'Dark' : 'Light'}
          </span>
          <button
            className={`toggle-switch ${props.mode === 'dark' ? 'toggle-switch--on' : ''}`}
            onClick={props.toggleMode}
            aria-label="Toggle dark mode"
          />
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  aboutText: PropTypes.string,
  mode: PropTypes.string.isRequired,
  toggleMode: PropTypes.func.isRequired,
};

Navbar.defaultProps = {
  title: 'Cool Text App',
  aboutText: 'About',
};