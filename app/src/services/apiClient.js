const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://khetibazar.onrender.com/api';

export const API_CONFIG = {
  BASE_URL,
  AUTH_URL: process.env.EXPO_PUBLIC_AUTH_URL || `${BASE_URL}/auth`,
  POST_URL: process.env.EXPO_PUBLIC_POST_URL || `${BASE_URL}/posts`,
  MARKET_URL: process.env.EXPO_PUBLIC_MARKET_URL || `${BASE_URL}/market`,
  PROFILE_URL: process.env.EXPO_PUBLIC_PROFILE_URL || `${BASE_URL}/profile`,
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
