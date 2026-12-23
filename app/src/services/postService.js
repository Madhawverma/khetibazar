import { FEED_POSTS } from '../data/homeData';
import { API_CONFIG, apiRequest } from './apiClient';

let localPosts = [...FEED_POSTS];

export const postService = {
  async getFeed({ trendingOnly = false, query = '' } = {}) {
    try {
      const res = await apiRequest(`${API_CONFIG.POST_URL}`);
      if (res?.success && Array.isArray(res.data)) {
        localPosts = res.data;
      }
    } catch {}
    return localPosts.filter((p) => {
      if (trendingOnly && !p.trending) return false;
      if (!query.trim()) return true;
      return `${p.author || ''} ${p.text || p.title || ''} ${p.location || ''}`.toLowerCase().includes(query.toLowerCase());
    });
  },

  async createPost(postData) {
    const newPost = {
      ...postData,
      id: String(Date.now()),
      time: 'अभी-अभी',
      likes: 0,
      comments: 0,
      trending: true,
    };
    try {
      const res = await apiRequest(`${API_CONFIG.POST_URL}`, {
        method: 'POST',
        body: JSON.stringify(newPost),
      });
      if (res?.success && res.data) {
        localPosts = [res.data, ...localPosts];
        return res.data;
      }
    } catch {}
    localPosts = [newPost, ...localPosts];
    return newPost;
  },

  async toggleLike(postId) {
    return { postId, toggled: true };
  },
};
