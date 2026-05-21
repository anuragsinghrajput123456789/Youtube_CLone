import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { mockVideos } from '../data/mockVideos';
import { Clock, Play, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Home = ({ searchQuery, onSelectVideo }) => {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState("All");
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const categories = ["All", "Music", "Tech", "Coding", "Lo-Fi", "Aesthetics"];

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      try {
        const fetchedVideos = await api.getVideos(searchQuery, activeCategory);
        setVideos(fetchedVideos || []);
      } catch (err) {
        console.warn("Backend API not reachable or failed. Using seed mock data as fallback.", err);
        // Fallback filtering on client side
        let localVideos = mockVideos;
        if (activeCategory && activeCategory !== "All") {
          localVideos = localVideos.filter(v => v.category === activeCategory);
        }
        if (searchQuery) {
          localVideos = localVideos.filter(video => 
            video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            video.channel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            video.category.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }
        setVideos(localVideos);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [searchQuery, activeCategory]);

  return (
    <div className="home-container fade-in-up">
      {/* Category Pills */}
      <div className="category-pills-bar">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Video Feed Grid */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', color: 'var(--text-muted)' }}>
          <div className="logo-play-shape" style={{ animation: 'spin var(--transition-speed-slow) linear infinite', width: '32px', height: '32px', border: '3px solid var(--accent)', borderTopColor: 'transparent', borderRadius: '50%', marginBottom: '16px' }}></div>
          <p style={{ letterSpacing: '0.05em', fontSize: '0.9rem' }}>Tuning the atmospheric feed...</p>
        </div>
      ) : videos.length === 0 ? (
        <div className="empty-search-state">
          <h3>No videos found</h3>
          <p>Try searching for something else or browse other categories.</p>
        </div>
      ) : (
        <div className="video-grid">
          {videos.map((video) => (
            <div 
              key={video.id} 
              className="video-card"
              onClick={() => onSelectVideo(video)}
            >
              {/* Thumbnail Container */}
              <div className="card-thumbnail-container">
                <img 
                  className="card-thumbnail-img"
                  src={video.thumbnail || `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`} 
                  alt={video.title}
                  onError={(e) => {
                    e.target.src = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
                  }}
                />
                
                {/* Hover Play Overlay */}
                <div className="card-hover-overlay">
                  <div className="play-hover-circle">
                    <Play fill="currentColor" size={24} />
                  </div>
                </div>

                {/* Duration Badge */}
                <span className={`duration-badge ${video.duration === 'LIVE' ? 'live' : ''}`}>
                  {video.duration}
                </span>
              </div>

              {/* Video Info Details */}
              <div className="card-details">
                <div 
                  className="card-channel-avatar"
                  style={{ backgroundColor: video.channel.avatarBg }}
                >
                  {video.channel.avatar}
                </div>
                <div className="card-meta">
                  <h3 className="card-video-title" title={video.title}>
                    {video.title}
                  </h3>
                  <div className="card-channel-name-wrapper">
                    <span className="card-channel-name">{video.channel.name}</span>
                    {video.channel.subs && (
                      <CheckCircle className="channel-verified-badge" size={12} style={{ color: 'var(--accent)' }} />
                    )}
                  </div>
                  <div className="card-stats">
                    <span>{video.views}</span>
                    <span className="stats-dot">•</span>
                    <span>{video.publishedAt}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
