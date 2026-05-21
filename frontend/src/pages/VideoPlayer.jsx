import React, { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, Share2, Download, Send, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { mockVideos } from '../data/mockVideos';
import { useTheme } from '../context/ThemeContext';
import { api } from '../utils/api';

const VideoPlayer = ({ video, onSelectVideo }) => {
  const { theme } = useTheme();
  const [likes, setLikes] = useState(120);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  
  // Interactive comments state
  const [comments, setComments] = useState([]);
  const [newCommentText, setNewCommentText] = useState('');

  // Synchronize dynamic likes and comments with selected video changes
  useEffect(() => {
    if (video) {
      setLikes(Math.floor(Math.random() * 5000) + 120);
      setIsLiked(false);
      setIsDisliked(false);
      setComments(video.comments || []);
      setDescExpanded(false);
      
      // Scroll smoothly to top when loading a new video
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Fetch dynamic backend recommendations
      const fetchRecommendations = async () => {
        try {
          const fetchedVideos = await api.getVideos();
          const recs = (fetchedVideos || []).filter(v => v.id !== video.id);
          setRecommendations(recs.length > 0 ? recs : mockVideos.filter(v => v.id !== video.id));
        } catch (err) {
          const recs = mockVideos.filter(v => v.id !== video.id);
          setRecommendations(recs);
        }
      };
      
      // Let the backend register a view increment if applicable
      const incrementView = async () => {
        try {
          await api.getVideoById(video._id || video.id);
        } catch (err) {
          console.warn("Could not register backend view increment:", err.message);
        }
      };

      fetchRecommendations();
      incrementView();
    }
  }, [video]);

  if (!video) return null;

  const handleLike = () => {
    if (isLiked) {
      setLikes(prev => prev - 1);
      setIsLiked(false);
    } else {
      setLikes(prev => prev + 1);
      setIsLiked(true);
      if (isDisliked) setIsDisliked(false);
    }
  };

  const handleDislike = () => {
    if (isDisliked) {
      setIsDisliked(false);
    } else {
      setIsDisliked(true);
      if (isLiked) {
        setLikes(prev => prev - 1);
        setIsLiked(false);
      }
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    try {
      const commentId = video._id || video.id;
      const postedComment = await api.addComment(commentId, newCommentText);
      setComments(prev => [postedComment, ...prev]);
    } catch (err) {
      console.warn("Could not post comment to backend. Posting locally as fallback.", err);
      // Fallback local post
      const newComment = {
        id: Date.now(),
        author: "You (Guest)",
        avatar: "YG",
        avatarBg: "var(--accent)",
        text: newCommentText,
        likes: 0,
        publishedAt: "Just now"
      };
      setComments(prev => [newComment, ...prev]);
    } finally {
      setNewCommentText('');
    }
  };

  return (
    <div className="player-page-container fade-in-up">
      {/* Dynamic Ambient backglow aura behind video player */}
      <div className="cinema-ambient-glow"></div>

      <div className="player-content-layout">
        {/* Left Side: Video Player, Info, Comments */}
        <div className="player-main-column">
          {/* Immersive Video Screen with cinema box */}
          <div className="video-viewport-wrapper">
            <iframe
              className="video-iframe"
              src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          {/* Video Metadata Header */}
          <h1 className="player-video-title">{video.title}</h1>

          {/* Action Row: Author, Subs, Likes, Actions */}
          <div className="player-action-row">
            <div className="channel-info-block">
              <div 
                className="channel-avatar-big"
                style={{ backgroundColor: video.channel.avatarBg }}
              >
                {video.channel.avatar}
              </div>
              <div className="channel-meta-text">
                <div className="channel-title-badge">
                  <h3>{video.channel.name}</h3>
                  <CheckCircle className="channel-verified-badge" size={14} style={{ color: 'var(--accent)' }} />
                </div>
                <span>{video.channel.subs}</span>
              </div>
              
              <button 
                className={`subscribe-action-btn ${isSubscribed ? 'subscribed' : ''}`}
                onClick={() => setIsSubscribed(!isSubscribed)}
              >
                {isSubscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </div>

            <div className="actions-button-group">
              {/* Like / Dislike buttons */}
              <div className="like-dislike-pill">
                <button className={`like-btn ${isLiked ? 'active' : ''}`} onClick={handleLike}>
                  <ThumbsUp size={16} fill={isLiked ? 'currentColor' : 'none'} />
                  <span>{likes}</span>
                </button>
                <div className="divider-line"></div>
                <button className={`dislike-btn ${isDisliked ? 'active' : ''}`} onClick={handleDislike}>
                  <ThumbsDown size={16} fill={isDisliked ? 'currentColor' : 'none'} />
                </button>
              </div>

              <button className="utility-action-btn">
                <Share2 size={16} />
                <span className="desktop-only">Share</span>
              </button>

              <button className="utility-action-btn desktop-only">
                <Download size={16} />
                <span>Download</span>
              </button>
            </div>
          </div>

          {/* Video Description Block */}
          <div className={`description-expand-box ${descExpanded ? 'expanded' : ''}`}>
            <div className="description-stats-summary">
              <span>{video.views}</span>
              <span>{video.publishedAt}</span>
              <span className="description-category-tag">{video.category}</span>
            </div>
            
            <p className="description-main-text">
              {video.description}
            </p>

            <button 
              className="description-toggle-btn"
              onClick={() => setDescExpanded(!descExpanded)}
            >
              {descExpanded ? (
                <>Show less <ChevronUp size={16} /></>
              ) : (
                <>Show more <ChevronDown size={16} /></>
              )}
            </button>
          </div>

          {/* Comments Section */}
          <div className="comments-section-container">
            <h2 className="comments-count-title">{comments.length} Comments</h2>
            
            {/* Post comment form */}
            <form className="post-comment-form" onSubmit={handleCommentSubmit}>
              <div className="user-avatar-current">AS</div>
              <div className="comment-input-wrapper">
                <input
                  type="text"
                  placeholder="Add a public comment..."
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                />
                <button 
                  type="submit" 
                  className={`submit-comment-btn ${newCommentText.trim() ? 'active' : ''}`}
                  disabled={!newCommentText.trim()}
                >
                  <Send size={16} />
                </button>
              </div>
            </form>

            {/* Comment Thread List */}
            <div className="comments-list">
              {comments.map((c) => (
                <div key={c.id} className="comment-item-card fade-in-up">
                  <div 
                    className="comment-author-avatar"
                    style={{ backgroundColor: c.avatarBg || '#555' }}
                  >
                    {c.avatar}
                  </div>
                  <div className="comment-content-block">
                    <div className="comment-header-row">
                      <span className="comment-author-name">{c.author}</span>
                      <span className="comment-time-stamp">{c.publishedAt}</span>
                    </div>
                    <p className="comment-text-content">{c.text}</p>
                    <div className="comment-action-likes">
                      <button className="comment-like-icon-btn">
                        <ThumbsUp size={12} />
                      </button>
                      <span className="comment-likes-tally">{c.likes}</span>
                      <button className="comment-dislike-icon-btn">
                        <ThumbsDown size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Recommendation Sidebar */}
        <div className="player-sidebar-column">
          <h2 className="sidebar-up-next-title">Up next</h2>
          <div className="recommendations-list">
            {recommendations.map((rec) => (
              <div 
                key={rec.id} 
                className="rec-video-card"
                onClick={() => onSelectVideo(rec)}
              >
                <div className="rec-thumbnail-wrapper">
                  <img
                    src={rec.thumbnail || `https://img.youtube.com/vi/${rec.id}/hqdefault.jpg`}
                    alt={rec.title}
                    className="rec-thumbnail-img"
                    onError={(e) => {
                      e.target.src = `https://img.youtube.com/vi/${rec.id}/hqdefault.jpg`;
                    }}
                  />
                  <span className="rec-duration-badge">{rec.duration}</span>
                </div>
                <div className="rec-meta-details">
                  <h3 className="rec-video-title" title={rec.title}>
                    {rec.title}
                  </h3>
                  <span className="rec-channel-name">{rec.channel.name}</span>
                  <div className="rec-stats">
                    <span>{rec.views}</span>
                    <span>•</span>
                    <span>{rec.publishedAt}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
