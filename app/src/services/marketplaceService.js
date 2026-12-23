import { CATEGORIES, PRODUCTS_DATA, RENTALS_DATA, MANDI_RATES, ALL_UNITS } from '../data/homeData';
import { API_CONFIG, apiRequest } from './apiClient';

export const marketplaceService = {
  async getCategories() {
    try {
      const res = await apiRequest(`${API_CONFIG.MARKET_URL}/categories`);
      if (res?.success && Array.isArray(res.data) && res.data.length > 0 && res.data[0]?.title) {
        return res.data;
      }
    } catch {}
    return CATEGORIES;
  },

  async getProducts() {
    return PRODUCTS_DATA;
  },

  async getRentals() {
    return RENTALS_DATA;
  },

  async getMandiRates(location = '') {
    try {
      const res = await apiRequest(`${API_CONFIG.MARKET_URL}/mandi-rates?location=${encodeURIComponent(location)}`);
      if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
        return res.data;
      }
    } catch {}
    return MANDI_RATES;
  },

  getUnits() {
    return ALL_UNITS;
  },
};
