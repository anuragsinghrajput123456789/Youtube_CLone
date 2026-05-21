const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

/**
 * Standard utility to parse duration (in seconds or string) to YouTube style format (mm:ss)
 */
export const formatDuration = (d) => {
  if (d === 0 || d === 'LIVE' || !d) return 'LIVE';
  if (typeof d === 'string') return d;
  const minutes = Math.floor(d / 60);
  const seconds = d % 60;
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

/**
 * Custom function to convert timestamps into YouTube-style relative timestamps
 */
export const getRelativeTime = (dateStr) => {
  if (!dateStr) return 'some time ago';
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  
  if (isNaN(date.getTime())) return dateStr; // fallback if already relative string

  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffMonths / 12);

  if (diffYears > 0) return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`;
  if (diffMonths > 0) return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  return `${diffMins > 0 ? diffMins : 1} minute${diffMins > 1 ? 's' : ''} ago`;
};

/**
 * Normalizes single comment object from backend format to frontend format
 */
export const normalizeComment = (c) => {
  if (!c) return null;
  const timeText = (c.publishedAt && (c.publishedAt.toString().includes('T') || !c.publishedAt.toString().includes('ago')))
    ? getRelativeTime(c.publishedAt)
    : c.publishedAt || 'some time ago';

  return {
    id: c._id || c.id,
    author: c.author || 'Anonymous',
    avatar: c.avatar || (c.author ? c.author.substring(0, 2).toUpperCase() : 'AU'),
    avatarBg: c.avatarBg || 'var(--accent)',
    text: c.text,
    likes: c.likes || 0,
    publishedAt: timeText
  };
};

/**
 * Normalizes backend MongoDB Video records into the React components' design schema
 */
export const normalizeVideo = (v) => {
  if (!v) return null;
  
  // If it's already fully formatted or mock object without database ownership, return as-is
  if (v.channel && typeof v.channel === 'object' && !v.videoFile) return v;

  const formattedViews = v.views >= 1e9 
    ? `${(v.views / 1e9).toFixed(1)}B views` 
    : v.views >= 1e6 
      ? `${(v.views / 1e6).toFixed(1)}M views` 
      : v.views >= 1e3 
        ? `${(v.views / 1e3).toFixed(0)}K views` 
        : `${v.views} views`;

  const channelName = v.owner?.fullname || v.channelName || 'AuraTube Seeder';
  const firstLetter = channelName.substring(0, 2).toUpperCase();

  return {
    id: v.videoFile || v.id, // YouTube Video ID
    _id: v._id, // MongoDB Object ID
    title: v.title,
    description: v.description,
    duration: formatDuration(v.duration),
    views: formattedViews,
    publishedAt: getRelativeTime(v.createdAt || v.publishedAt),
    category: v.category || 'Other',
    channel: {
      name: channelName,
      avatar: firstLetter,
      avatarBg: v.avatarBg || '#8b5cf6',
      subs: v.owner?.subscribersCount !== undefined ? `${v.owner.subscribersCount} subscribers` : '14.3M subscribers'
    },
    comments: (v.comments || []).map(normalizeComment)
  };
};

/**
 * Robust fetch wrapper that forwards cookies, parses JSON, and standardizes errors
 */
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    credentials: 'include',
    ...options,
    headers: {
      ...options.headers,
    },
  };

  // Automatically stringify body if it's a plain object (not FormData)
  if (options.body && typeof options.body === 'object' && !(options.body instanceof FormData)) {
    defaultOptions.headers['Content-Type'] = 'application/json';
    defaultOptions.body = JSON.stringify(options.body);
  }

  try {
    const response = await fetch(url, defaultOptions);
    let data = null;
    
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    if (!response.ok) {
      const errorMessage = data?.message || `API Error: ${response.status} ${response.statusText}`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data?.data !== undefined ? data.data : data;
  } catch (error) {
    console.error(`API Call failed on ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  // Authentication
  async register(formData) {
    return apiCall('/users/register', {
      method: 'POST',
      body: formData,
    });
  },

  async login(usernameOrEmail, password) {
    const body = { password };
    if (usernameOrEmail.includes('@')) {
      body.email = usernameOrEmail;
    } else {
      body.username = usernameOrEmail;
    }
    return apiCall('/users/login', {
      method: 'POST',
      body,
    });
  },

  async logout() {
    return apiCall('/users/logout', {
      method: 'POST',
    });
  },

  async getCurrentUser() {
    return apiCall('/users/current-user', {
      method: 'GET',
    });
  },

  // Videos
  async getVideos(query = '', category = '') {
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (category && category !== 'All') params.append('category', category);
    
    const queryString = params.toString() ? `?${params.toString()}` : '';
    const rawVideos = await apiCall(`/videos${queryString}`, {
      method: 'GET',
    });
    
    // Normalize all videos returned from backend
    return (rawVideos || []).map(normalizeVideo);
  },

  async getVideoById(videoId) {
    const rawVideo = await apiCall(`/videos/${videoId}`, {
      method: 'GET',
    });
    return normalizeVideo(rawVideo);
  },

  async publishVideo(videoData) {
    const rawVideo = await apiCall('/videos', {
      method: 'POST',
      body: videoData,
    });
    return normalizeVideo(rawVideo);
  },

  async deleteVideo(videoId) {
    return apiCall(`/videos/${videoId}`, {
      method: 'DELETE',
    });
  },

  // Video Comments
  async addComment(videoId, text) {
    const rawComment = await apiCall(`/videos/${videoId}/comments`, {
      method: 'POST',
      body: { text },
    });
    return normalizeComment(rawComment);
  },
};
