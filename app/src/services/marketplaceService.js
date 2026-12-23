import { CATEGORIES, PRODUCTS_DATA, RENTALS_DATA, MANDI_RATES, ALL_UNITS } from '../data/homeData';

export const marketplaceService = {
  async getCategories() {
    return CATEGORIES;
  },

  async getProducts() {
    return PRODUCTS_DATA;
  },

  async getRentals() {
    return RENTALS_DATA;
  },

  async getMandiRates() {
    return MANDI_RATES;
  },

  getUnits() {
    return ALL_UNITS;
  },
};
