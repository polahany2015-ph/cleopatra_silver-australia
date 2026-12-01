import React from 'react';
import { Search } from 'lucide-react';

interface SearchComponentProps {
  onClick?: () => void;
}

const SearchComponent: React.FC<SearchComponentProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Search the Royal Collection"
      className="nav-search-trigger"
    >
      {/* Compact icon for mobile & tablet */}
      <span className="nav-search-compact">
        <Search size={19} />
      </span>

      {/* Glowing desktop search pill */}
      <span className="nav-search-desktop-box">
        <div id="poda" className="nav-search-poda group">
          <div className="nav-search-glow-1" />
          <div className="nav-search-glow-2" />
          <div id="main" className="nav-search-main">
            <span className="nav-search-icon-inner">
              <Search size={15} />
            </span>
            <span className="nav-search-placeholder">Search...</span>
          </div>
        </div>
      </span>
    </button>
  );
};

export default SearchComponent;
