export const API_CONFIG = {
  AUTH_URL: process.env.EXPO_PUBLIC_AUTH_URL || 'http://localhost:4001/api/auth',
  POST_URL: process.env.EXPO_PUBLIC_POST_URL || 'http://localhost:4002/api/posts',
  MARKET_URL: process.env.EXPO_PUBLIC_MARKET_URL || 'http://localhost:4003/api/market',
  PROFILE_URL: process.env.EXPO_PUBLIC_PROFILE_URL || 'http://localhost:4004/api/profile',
};

export async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}
