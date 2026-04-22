const API_BASE = import.meta.env.VITE_APP_URL;

export const authService = {
  async adminLogin(email, password) {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  },

  async sendOtp(email) {
    const res = await fetch(`${API_BASE}/api/otp/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  },

  async verifyOtp(email, otp) {
    const res = await fetch(`${API_BASE}/api/otp/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  },
};
