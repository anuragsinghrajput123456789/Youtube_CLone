import React, { useState } from 'react';
import { Menu, Search, Bell, Video, Palette, Sparkles, X, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ 
  onToggleSidebar, 
  onOpenThemeDrawer, 
  searchQuery, 
  setSearchQuery, 
  onGoHome,
  user,
  onOpenAuth,
  onOpenUpload,
  onLogout 
}) => {
  const { theme } = useTheme();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  
  const suggestions = [
    "lofi hip hop radio",
    "Apple Vision Pro review",
    "Synthwave retrowave mix",
    "JavaScript tutorial for beginners",
    "Starship engine ambient",
    "Dream desk setup"
  ];

  const filteredSuggestions = suggestions.filter(s => 
    s.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSuggestionClick = (val) => {
    setSearchQuery(val);
    setShowSuggestions(false);
  };

  const handleClear = () => {
    setSearchQuery('');
  };

  return (
    <nav className="navbar-container">
      {/* Left side: Logo & Toggle */}
      <div className="nav-left">
        <button className="nav-icon-btn toggle-sidebar-btn" onClick={onToggleSidebar} aria-label="Toggle Sidebar">
          <Menu size={20} />
        </button>
        <div className="nav-logo" onClick={onGoHome}>
          <div className="logo-icon">
            <Sparkles size={16} className="logo-sparkle" />
            <div className="logo-play-shape"></div>
          </div>
          <span className="logo-text">
            Aura<span className="logo-accent">Tube</span>
          </span>
        </div>
      </div>

      {/* Middle side: Search bar */}
      <div className="nav-middle">
        <div className="search-wrapper">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by title, channel or category..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={handleClear}>
                <X size={16} />
              </button>
            )}
          </div>
          <button className="search-btn">
            <Search size={18} />
          </button>

          {/* Suggestions Dropdown */}
          {showSuggestions && searchQuery && filteredSuggestions.length > 0 && (
            <div className="search-suggestions-dropdown fade-in-up">
              {filteredSuggestions.map((s, idx) => (
                <div 
                  key={idx} 
                  className="suggestion-item"
                  onMouseDown={() => handleSuggestionClick(s)}
                >
                  <Search size={14} className="s-icon" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right side: Actions & Customize */}
      <div className="nav-right" style={{ position: 'relative' }}>
        {/* Magic theme customization button */}
        <button 
          className="nav-customizer-trigger nav-icon-btn glow-button"
          onClick={onOpenThemeDrawer}
          title="Open Aura Theme Customizer"
        >
          <Palette size={20} className="palette-icon" />
          <span className="glow-badge">twist</span>
        </button>

        <button 
          className="nav-icon-btn desktop-only" 
          title="Create Video"
          onClick={user ? onOpenUpload : onOpenAuth}
        >
          <Video size={20} />
        </button>

        <button className="nav-icon-btn desktop-only" title="Notifications">
          <Bell size={20} />
        </button>

        {/* User Identity Section */}
        {user ? (
          <div style={{ position: 'relative' }}>
            <div 
              className="nav-avatar-glow" 
              style={{ cursor: 'pointer' }}
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              title={user.fullname}
            >
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.fullname} 
                  style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} 
                  onError={(e) => {
                    // Fallback to text initials if image fails
                    e.target.style.display = 'none';
                  }}
                />
              ) : (
                <div className="nav-avatar">{user.fullname?.substring(0, 2).toUpperCase() || 'US'}</div>
              )}
            </div>

            {/* Micro User Dropdown */}
            {showUserDropdown && (
              <div 
                className="search-suggestions-dropdown fade-in-up"
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '48px',
                  width: '180px',
                  padding: '8px',
                  background: 'var(--bg-glass)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  zIndex: 1000
                }}
              >
                <div style={{ padding: '6px 8px', borderBottom: '1px solid var(--border-color)', marginBottom: '4px' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.fullname}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>@{user.username}</div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setShowUserDropdown(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '8px',
                    borderRadius: '6px',
                    border: 'none',
                    background: 'none',
                    color: '#ef4444',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'background var(--transition-speed-fast)'
                  }}
                  onMouseEnter={(e) => e.target.style.background = 'rgba(239, 68, 68, 0.08)'}
                  onMouseLeave={(e) => e.target.style.background = 'none'}
                >
                  <LogOut size={14} />
                  <span>Logout Identity</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <button 
            className="glow-button"
            onClick={onOpenAuth}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: 'none',
              background: 'var(--accent)',
              color: '#000',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'pointer',
              boxShadow: 'var(--glow-shadow)'
            }}
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
