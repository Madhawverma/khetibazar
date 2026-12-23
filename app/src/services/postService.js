import { FEED_POSTS } from '../data/homeData';

let localPosts = [...FEED_POSTS];

export const postService = {
  async getFeed({ trendingOnly = false, query = '' } = {}) {
    return localPosts.filter((p) => {
      if (trendingOnly && !p.trending) return false;
      if (!query.trim()) return true;
      return `${p.author} ${p.text} ${p.location}`.toLowerCase().includes(query.toLowerCase());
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
    localPosts = [newPost, ...localPosts];
    return newPost;
  },

  async toggleLike(postId) {
    return { postId, toggled: true };
  },
};
