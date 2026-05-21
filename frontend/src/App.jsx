import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ThemeSelector from './components/ThemeSelector';
import AuthModal from './components/AuthModal';
import UploadModal from './components/UploadModal';
import Home from './pages/Home';
import VideoPlayer from './pages/VideoPlayer';
import { useTheme } from './context/ThemeContext';
import { api } from './utils/api';

function App() {
  const { theme } = useTheme();
  
  // Layout and view states
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal states
  const [isThemeDrawerOpen, setIsThemeDrawerOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  
  // User authentication state
  const [user, setUser] = useState(null);
  
  // Dynamic reload key to force-refetch Home list
  const [reloadKey, setReloadKey] = useState(0);

  // Authenticate session on first load
  useEffect(() => {
    const checkUserSession = async () => {
      try {
        const currentUser = await api.getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        console.log("No active user session detected.");
      }
    };
    checkUserSession();
  }, []);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleOpenThemeDrawer = () => {
    setIsThemeDrawerOpen(true);
  };

  const handleCloseThemeDrawer = () => {
    setIsThemeDrawerOpen(false);
  };

  const handleSelectVideo = (video) => {
    setSelectedVideo(video);
  };

  const handleGoHome = () => {
    setSelectedVideo(null);
    setActiveTab('home');
    setSearchQuery('');
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch (err) {
      console.warn("Server-side logout failed:", err.message);
    } finally {
      setUser(null);
      // If playing a custom uploaded video from owner, go home
      setSelectedVideo(null);
    }
  };

  const handleUploadSuccess = (newVideo) => {
    setReloadKey(prev => prev + 1);
    // Play the uploaded video immediately for a premium user experience
    setSelectedVideo(newVideo);
  };

  return (
    <div className={`app-container ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Premium Dynamic Ambient Glow Background */}
      <div className="ambient-glow-bg"></div>

      {/* Navigation Bar */}
      <Navbar
        onToggleSidebar={toggleSidebar}
        onOpenThemeDrawer={handleOpenThemeDrawer}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onGoHome={handleGoHome}
        user={user}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenUpload={() => setIsUploadModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Primary Workspace Layout */}
      <div className="main-content-layout">
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenThemeDrawer={handleOpenThemeDrawer}
          onGoHome={handleGoHome}
        />

        {/* Responsive Page Viewport */}
        <main className="page-viewport">
          {selectedVideo ? (
            <VideoPlayer 
              video={selectedVideo} 
              onSelectVideo={handleSelectVideo} 
            />
          ) : (
            <Home 
              key={reloadKey}
              searchQuery={searchQuery} 
              onSelectVideo={handleSelectVideo} 
            />
          )}
        </main>
      </div>

      {/* Sliding Customize Drawer Panel */}
      <ThemeSelector 
        isOpen={isThemeDrawerOpen} 
        onClose={handleCloseThemeDrawer} 
      />

      {/* Beautiful Dynamic Glassmorphic Modals */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onAuthSuccess={handleAuthSuccess}
      />

      <UploadModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
        onUploadSuccess={handleUploadSuccess}
      />
    </div>
  );
}

export default App;
