const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081';

const getAuthToken = () =>
  localStorage.getItem('adminToken') || localStorage.getItem('userToken');

const buildAuthHeaders = () => {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const apiClient = {
  // Rooms endpoints
  getRooms: async () => {
    try {
      const response = await fetch(`${API_URL}/api/rooms`);
      if (!response.ok) throw new Error('Failed to fetch rooms');
      return await response.json();
    } catch (error) {
      console.error('Error fetching rooms:', error);
      throw error;
    }
  },

  getRoomById: async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/rooms/${id}`);
      if (!response.ok) throw new Error('Failed to fetch room');
      return await response.json();
    } catch (error) {
      console.error('Error fetching room:', error);
      throw error;
    }
  },

  // Bookings endpoints
  createBooking: async (bookingData) => {
    try {
      const parseError = async (response) => {
        let text = '';
        try {
          text = await response.text();
        } catch {
          return `Request failed (${response.status})`;
        }
        if (!text) {
          return `Request failed (${response.status})`;
        }
        try {
          const data = JSON.parse(text);
          return data.message || text;
        } catch {
          return text;
        }
      };
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...buildAuthHeaders(),
        },
        body: JSON.stringify(bookingData),
      });
      if (!response.ok) {
        const message = await parseError(response);
        const error = new Error(message || 'Failed to create booking');
        error.status = response.status;
        throw error;
      }
      return await response.json();
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  },

  getBookings: async () => {
    try {
      const response = await fetch(`${API_URL}/api/bookings/admin`, {
        headers: {
          ...buildAuthHeaders(),
        },
      });
      if (!response.ok) throw new Error('Failed to fetch bookings');
      return await response.json();
    } catch (error) {
      console.error('Error fetching bookings:', error);
      throw error;
    }
  },

  updateBookingStatus: async (bookingId, status) => {
    try {
      const response = await fetch(
        `${API_URL}/api/bookings/${bookingId}/status?status=${encodeURIComponent(status)}`,
        {
          method: 'PATCH',
          headers: {
            ...buildAuthHeaders(),
          },
        }
      );
      if (!response.ok) throw new Error('Failed to update booking');
      return await response.json();
    } catch (error) {
      console.error('Error updating booking:', error);
      throw error;
    }
  },

  // Admin login
  adminLogin: async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) throw new Error('Login failed');
      return await response.json();
    } catch (error) {
      console.error('Error during admin login:', error);
      throw error;
    }
  },

  // User login
  userLogin: async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) throw new Error('Login failed');
      return await response.json();
    } catch (error) {
      console.error('Error during user login:', error);
      throw error;
    }
  },

  // User signup
  userSignup: async (signupData) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupData),
      });
      if (!response.ok) throw new Error('Signup failed');
      return await response.json();
    } catch (error) {
      console.error('Error during user signup:', error);
      throw error;
    }
  },

  // Dashboard stats
  getDashboardStats: async () => {
    try {
      const response = await fetch(`${API_URL}/api/admin/stats`, {
        headers: {
          ...buildAuthHeaders(),
        },
      });
      if (!response.ok) throw new Error('Failed to fetch stats');
      return await response.json();
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw error;
    }
  },

  // Contact form submission
  submitContact: async (contactData) => {
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });
      if (!response.ok) throw new Error('Failed to submit contact form');
      return await response.json();
    } catch (error) {
      console.error('Error submitting contact form:', error);
      throw error;
    }
  },
};

export default apiClient;
