const DEMO_OTP = '123456';

export const authService = {
  async sendOtp(phone) {
    await new Promise((r) => setTimeout(r, 600));
    return { success: true, phone, demoOtp: DEMO_OTP };
  },

  async verifyOtp(phone, code) {
    await new Promise((r) => setTimeout(r, 400));
    if (code !== DEMO_OTP) {
      throw new Error('Wrong OTP / गलत OTP (Demo: 123456)');
    }
    return {
      success: true,
      user: { phone, name: 'Madhaw Verma', initials: 'MV', verified: true },
      token: 'demo-jwt-token',
    };
  },

  async logout() {
    return { success: true };
  },
};
