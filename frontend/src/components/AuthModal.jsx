import React, { useState } from 'react';
import { X, User, Mail, Lock, Upload, Image, Sparkles } from 'lucide-react';
import { api } from '../utils/api';

const AuthModal = ({ isOpen, onClose, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullname: '',
    username: '',
    email: '',
    password: '',
  });
  
  const [avatar, setAvatar] = useState(null);
  const [coverImage, setCoverImage] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [coverPreview, setCoverPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    if (type === 'avatar') {
      setAvatar(file);
      setAvatarPreview(URL.createObjectURL(file));
    } else {
      setCoverImage(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        // Log in
        const { username, password } = formData;
        const loggedInUser = await api.login(username, password);
        onAuthSuccess(loggedInUser.user || loggedInUser);
        onClose();
      } else {
        // Register
        const signupData = new FormData();
        signupData.append('fullname', formData.fullname);
        signupData.append('username', formData.username);
        signupData.append('email', formData.email);
        signupData.append('password', formData.password);
        
        if (avatar) {
          signupData.append('avatar', avatar);
        } else {
          throw new Error('Avatar image is required for aura identification.');
        }
        
        if (coverImage) {
          signupData.append('coverImage', coverImage);
        } else {
          throw new Error('Cover image is required.');
        }

        await api.register(signupData);
        
        // Auto-login after registration
        const loggedInUser = await api.login(formData.username, formData.password);
        onAuthSuccess(loggedInUser.user || loggedInUser);
        onClose();
      }
    } catch (err) {
      console.error("Auth action failed:", err);
      setError(err.message || 'Verification failed. Please check inputs.');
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
          maxWidth: '450px',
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
            <Sparkles size={24} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '0.02em', margin: '4px 0' }}>
            {isLogin ? 'Initialize Aura' : 'Create Identity'}
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {isLogin ? 'Access your custom themed streaming dashboard' : 'Sign up to publish videos and post aura-comments'}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', fontSize: '0.85rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <X size={16} style={{ cursor: 'pointer' }} onClick={() => setError('')} />
            <span>{error}</span>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {!isLogin && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  name="fullname"
                  placeholder="Enter full name"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  required={!isLogin}
                  style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', outline: 'none', transition: 'border-color var(--transition-speed-fast)' }}
                />
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Username</label>
            <div style={{ position: 'relative' }}>
              <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                name="username"
                placeholder={isLogin ? "Username or Email" : "Create username"}
                value={formData.username}
                onChange={handleInputChange}
                required
                style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', outline: 'none' }}
              />
            </div>
          </div>

          {!isLogin && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required={!isLogin}
                  style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', outline: 'none' }}
                />
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                required
                style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.03)', color: 'var(--text)', outline: 'none' }}
              />
            </div>
          </div>

          {/* Files uploads for Register */}
          {!isLogin && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '4px' }}>
              {/* Avatar file */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Avatar (Required)</span>
                <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80px', border: '1px dashed var(--border-color)', borderRadius: '8px', background: 'rgba(255,255,255,0.02)', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <>
                      <Upload size={16} style={{ color: 'var(--text-muted)', marginBottom: '4px' }} />
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Upload</span>
                    </>
                  )}
                  <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'avatar')} style={{ display: 'none' }} />
                </label>
              </div>

              {/* Cover Image file */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Cover Banner</span>
                <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80px', border: '1px dashed var(--border-color)', borderRadius: '8px', background: 'rgba(255,255,255,0.02)', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                  {coverPreview ? (
                    <img src={coverPreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <>
                      <Image size={16} style={{ color: 'var(--text-muted)', marginBottom: '4px' }} />
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Upload</span>
                    </>
                  )}
                  <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'coverImage')} style={{ display: 'none' }} />
                </label>
              </div>
            </div>
          )}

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
            ) : isLogin ? (
              'Unlock Atmosphere'
            ) : (
              'Materialize Identity'
            )}
          </button>
        </form>

        {/* Toggle link */}
        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {isLogin ? "New to the AuraVerse? " : "Already verified? "}
          </span>
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent)',
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0,
              textDecoration: 'underline'
            }}
          >
            {isLogin ? 'Create Account' : 'Login'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
