import React from 'react';
import { Home, Flame, Users, FolderHeart, History, ThumbsUp, Palette, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Sidebar = ({ isCollapsed, activeTab, setActiveTab, onOpenThemeDrawer, onGoHome }) => {
  const { theme } = useTheme();

  const primaryItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'trending', label: 'Trending', icon: Flame },
    { id: 'subscriptions', label: 'Subscriptions', icon: Users },
  ];

  const secondaryItems = [
    { id: 'library', label: 'Library', icon: FolderHeart },
    { id: 'history', label: 'History', icon: History },
    { id: 'liked', label: 'Liked Videos', icon: ThumbsUp },
  ];

  const subbedChannels = [
    { name: "Lofi Girl", avatar: "LG", bg: "#ff7e9e" },
    { name: "Marques Brownlee", avatar: "MB", bg: "#ff0000" },
    { name: "Neon Horizon", avatar: "NH", bg: "#8b5cf6" },
    { name: "Programming with Mosh", avatar: "PM", bg: "#2e2e2e" },
    { name: "Cozy Escapes", avatar: "CE", bg: "#8e6c7c" }
  ];

  const handleItemClick = (id) => {
    if (id === 'home') {
      onGoHome();
    } else {
      setActiveTab(id);
    }
  };

  return (
    <aside className={`sidebar-container ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Primary Items */}
      <div className="sidebar-group">
        {primaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleItemClick(item.id)}
            >
              <Icon className="sidebar-icon" size={18} />
              <span className="sidebar-label">{item.label}</span>
            </button>
          );
        })}
      </div>

      <hr className="sidebar-divider" />

      {/* Secondary Items */}
      <div className="sidebar-group">
        {secondaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleItemClick(item.id)}
            >
              <Icon className="sidebar-icon" size={18} />
              <span className="sidebar-label">{item.label}</span>
            </button>
          );
        })}
        
        {/* Custom Theme Trigger inside Sidebar */}
        <button 
          className="sidebar-item theme-sidebar-shortcut" 
          onClick={onOpenThemeDrawer}
        >
          <Palette className="sidebar-icon rainbow-glow-icon" size={18} />
          <span className="sidebar-label theme-label-bold">Aura Theme</span>
        </button>
      </div>

      {!isCollapsed && (
        <>
          <hr className="sidebar-divider" />
          
          {/* Subscriptions Group */}
          <div className="sidebar-group subscriptions-group">
            <h3 className="sidebar-title-heading">Subscriptions</h3>
            {subbedChannels.map((ch, idx) => (
              <div key={idx} className="sidebar-sub-channel">
                <div className="sub-channel-avatar" style={{ backgroundColor: ch.bg }}>
                  {ch.avatar}
                </div>
                <span className="sub-channel-name">{ch.name}</span>
                <span className="live-indicator-dot"></span>
              </div>
            ))}
          </div>

          <hr className="sidebar-divider" />
          
          <footer className="sidebar-footer">
            <p>© 2026 AuraTube</p>
            <p>Made with 💖 for Gemini Developers</p>
          </footer>
        </>
      )}
    </aside>
  );
};

export default Sidebar;
