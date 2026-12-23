export const profileService = {
  async getProfile(user) {
    return {
      name: user?.name || 'Madhaw Verma',
      phone: user?.phone ? `+91 ${user.phone}` : '+91 87701 52422',
      initials: user?.initials || 'MV',
      role: 'सत्यापित किसान',
      walletPoints: 50,
    };
  },

  async updateLanguage(lang) {
    return { success: true, lang };
  },
};
