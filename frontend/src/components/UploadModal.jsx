import React, { useState } from 'react';
import { X, Film, AlignLeft, Tag, Clock, Sparkles } from 'lucide-react';
import { api } from '../utils/api';

const UploadModal = ({ isOpen, onClose, onUploadSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Lo-Fi',
    videoFile: '', // We paste YouTube Video ID or URL
    thumbnail: '',
    duration: '180',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const categories = ["Music", "Tech", "Coding", "Lo-Fi", "Aesthetics", "Other"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCategorySelect = (cat) => {
    setFormData(prev => ({ ...prev, category: cat }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Extract YouTube ID if full URL is pasted
    let videoId = formData.videoFile.trim();
    if (videoId.includes('youtube.com') || videoId.includes('youtu.be')) {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = videoId.match(regExp);
      if (match && match[2].length === 11) {
        videoId = match[2];
      }
    }

    if (videoId.length !== 11) {
      setError('Please provide a valid 11-character YouTube Video ID or URL.');
      setLoading(false);
      return;
    }

    try {
      const dataToPublish = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        videoFile: videoId,
        thumbnail: formData.thumbnail.trim() || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
        duration: Number(formData.duration) || 180
      };

      const publishedVideo = await api.publishVideo(dataToPublish);
      onUploadSuccess(publishedVideo);
      onClose();
      // Clear form
      setFormData({
        title: '',
        description: '',
        category: 'Lo-Fi',
        videoFile: '',
        thumbnail: '',
        duration: '180',
      });
    } catch (err) {
      console.error("Video upload failed:", err);
      setError(err.message || 'Failed to publish video. Make sure you are logged in!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customizer-overlay fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
      {/* Modal Card */}
      <div 
        className="customizer-panel" 
        style={{
          width: '90%',
          maxWidth: '480px',
          height: 'auto',
          maxHeight: '90vh',
          position: 'relative',
          transform: 'none',
          overflowY: 'auto',
          padding: '32px 24px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          borderRadius: '16px',
          border: '1px solid var(--border-color)',
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(20px)'
        }}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: 'var(--text)',
            cursor: 'pointer',
            opacity: 0.7,
            transition: 'opacity var(--transition-speed-fast)'
          }}
          onMouseEnter={(e) => e.target.style.opacity = 1}
          onMouseLeave={(e) => e.target.style.opacity = 0.7}
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-glow)', color: 'var(--accent)', marginBottom: '12px' }}>
            <Film size={24} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '0.02em', margin: '4px 0' }}>
            Publish Stream
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Submit standard streams or YouTube URLs to integrate them directly into our multi-themed platform.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', fontSize: '0.85rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <X size={16} style={{ cursor: 'pointer' }} onClick={() => setError('')} />
            <span>{error}</span>
          </div>
        )}

        {/* Upload Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Title */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Video Title</label>
            <div style={{ position: 'relative' }}>
              <Film size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                name="title"
                placeholder="Name your premium stream..."
                value={formData.title}
                onChange={handleInputChange}
                required
                style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', outline: 'none' }}
              />
            </div>
          </div>

          {/* YouTube Link / ID */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>YouTube ID or URL</label>
            <div style={{ position: 'relative' }}>
              <Sparkles size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                name="videoFile"
                placeholder="e.g. jfKfPfyJRdk or YouTube link"
                value={formData.videoFile}
                onChange={handleInputChange}
                required
                style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', outline: 'none' }}
              />
            </div>
          </div>

          {/* Category Pill selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Aura Category</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleCategorySelect(cat)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '20px',
                    border: '1px solid',
                    borderColor: formData.category === cat ? 'var(--accent)' : 'var(--border-color)',
                    background: formData.category === cat ? 'var(--accent-glow)' : 'rgba(255,255,255,0.02)',
                    color: formData.category === cat ? 'var(--accent)' : 'var(--text-muted)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all var(--transition-speed-fast)'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Description</label>
            <div style={{ position: 'relative' }}>
              <AlignLeft size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
              <textarea
                name="description"
                placeholder="Tell viewers what your stream is about..."
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={3}
                style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', outline: 'none', resize: 'none', fontFamily: 'inherit' }}
              />
            </div>
          </div>

          {/* Optional Fields (Duration & Custom Thumbnail URL) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '12px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Duration (s)</span>
              <div style={{ position: 'relative' }}>
                <Clock size={14} style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="number"
                  name="duration"
                  placeholder="180"
                  value={formData.duration}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px 8px 8px 26px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', fontSize: '0.8rem', outline: 'none' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Custom Thumbnail Banner URL (Optional)</span>
              <div style={{ position: 'relative' }}>
                <Tag size={14} style={{ position: 'absolute', left: '8px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  name="thumbnail"
                  placeholder="Leave empty for auto high-res preview"
                  value={formData.thumbnail}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '8px 8px 8px 26px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', fontSize: '0.8rem', outline: 'none' }}
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '12px',
              borderRadius: '8px',
              border: 'none',
              background: 'var(--accent)',
              color: '#000',
              fontWeight: 700,
              cursor: 'pointer',
              marginTop: '8px',
              boxShadow: 'var(--glow-shadow)',
              transition: 'opacity var(--transition-speed-fast)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => e.target.style.opacity = 0.9}
            onMouseLeave={(e) => e.target.style.opacity = 1}
          >
            {loading ? (
              <span className="logo-play-shape" style={{ animation: 'spin 1s linear infinite', width: '16px', height: '16px', border: '2px solid #000', borderTopColor: 'transparent', borderRadius: '50%' }}></span>
            ) : (
              'Materialize Stream'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
