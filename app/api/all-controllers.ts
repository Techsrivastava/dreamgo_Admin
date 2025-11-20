// Centralized API Controllers for Admin Panel
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://trekventobackend-production.up.railway.app/api';

// =====================================================
// DASHBOARD APIs
// =====================================================
export * from './dashboard-controller';

// =====================================================
// PACKAGE APIs
// =====================================================
export * from './package-controller';

// =====================================================
// BOOKING APIs
// =====================================================
export * from './booking-controller';

// =====================================================
// CUSTOMER APIs
// =====================================================
export * from './customer-controller';

// =====================================================
// CATEGORY APIs
// =====================================================
export const getCategories = async () => {
  try {
    const response = await axios.get(`${API_URL}/categories`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching categories:', error);
    throw error.response?.data || error;
  }
};

export const createCategory = async (data: any) => {
  try {
    const response = await axios.post(`${API_URL}/categories/create`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error creating category:', error);
    throw error.response?.data || error;
  }
};

export const updateCategory = async (id: string, data: any) => {
  try {
    const response = await axios.put(`${API_URL}/categories/${id}`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error updating category:', error);
    throw error.response?.data || error;
  }
};

export const deleteCategory = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/categories/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting category:', error);
    throw error.response?.data || error;
  }
};

// =====================================================
// COUPON APIs
// =====================================================
export const getCoupons = async () => {
  try {
    const response = await axios.get(`${API_URL}/coupons`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching coupons:', error);
    throw error.response?.data || error;
  }
};

export const createCoupon = async (data: any) => {
  try {
    const response = await axios.post(`${API_URL}/coupons/create`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error creating coupon:', error);
    throw error.response?.data || error;
  }
};

export const updateCoupon = async (id: string, data: any) => {
  try {
    const response = await axios.put(`${API_URL}/coupons/${id}`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error updating coupon:', error);
    throw error.response?.data || error;
  }
};

export const deleteCoupon = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/coupons/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting coupon:', error);
    throw error.response?.data || error;
  }
};

// =====================================================
// LEAD APIs
// =====================================================
export const getLeads = async () => {
  try {
    const response = await axios.get(`${API_URL}/leads`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching leads:', error);
    throw error.response?.data || error;
  }
};

export const createLead = async (data: any) => {
  try {
    const response = await axios.post(`${API_URL}/leads/create`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error creating lead:', error);
    throw error.response?.data || error;
  }
};

export const updateLead = async (id: string, data: any) => {
  try {
    const response = await axios.put(`${API_URL}/leads/${id}`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error updating lead:', error);
    throw error.response?.data || error;
  }
};

export const deleteLead = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/leads/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting lead:', error);
    throw error.response?.data || error;
  }
};

// =====================================================
// GUIDE APIs
// =====================================================
export const getGuides = async () => {
  try {
    const response = await axios.get(`${API_URL}/guides`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching guides:', error);
    throw error.response?.data || error;
  }
};

export const createGuide = async (data: FormData) => {
  try {
    const response = await axios.post(`${API_URL}/guides/create`, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error creating guide:', error);
    throw error.response?.data || error;
  }
};

export const updateGuide = async (id: string, data: FormData) => {
  try {
    const response = await axios.put(`${API_URL}/guides/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error updating guide:', error);
    throw error.response?.data || error;
  }
};

export const deleteGuide = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/guides/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting guide:', error);
    throw error.response?.data || error;
  }
};

// =====================================================
// AD APIs
// =====================================================
export const getAds = async () => {
  try {
    const response = await axios.get(`${API_URL}/ads`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching ads:', error);
    throw error.response?.data || error;
  }
};

export const getActiveAds = async () => {
  try {
    const response = await axios.get(`${API_URL}/ads/active`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching active ads:', error);
    throw error.response?.data || error;
  }
};

export const createAd = async (data: FormData) => {
  try {
    const response = await axios.post(`${API_URL}/ads/create`, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error creating ad:', error);
    throw error.response?.data || error;
  }
};

export const updateAd = async (id: string, data: FormData) => {
  try {
    const response = await axios.put(`${API_URL}/ads/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error updating ad:', error);
    throw error.response?.data || error;
  }
};

export const deleteAd = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/ads/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting ad:', error);
    throw error.response?.data || error;
  }
};

// =====================================================
// NOTIFICATION APIs
// =====================================================
export const getNotifications = async () => {
  try {
    const response = await axios.get(`${API_URL}/notifications`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching notifications:', error);
    throw error.response?.data || error;
  }
};

export const getUnreadNotifications = async () => {
  try {
    const response = await axios.get(`${API_URL}/notifications/unread`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching unread notifications:', error);
    throw error.response?.data || error;
  }
};

export const markNotificationAsRead = async (id: string) => {
  try {
    const response = await axios.put(`${API_URL}/notifications/${id}/read`);
    return response.data;
  } catch (error: any) {
    console.error('Error marking notification as read:', error);
    throw error.response?.data || error;
  }
};

export const markAllNotificationsAsRead = async () => {
  try {
    const response = await axios.put(`${API_URL}/notifications/mark-all-read`);
    return response.data;
  } catch (error: any) {
    console.error('Error marking all notifications as read:', error);
    throw error.response?.data || error;
  }
};

export const deleteNotification = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/notifications/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting notification:', error);
    throw error.response?.data || error;
  }
};

// =====================================================
// JOB APIs
// =====================================================
export const getJobs = async () => {
  try {
    const response = await axios.get(`${API_URL}/v1/jobs`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching jobs:', error);
    throw error.response?.data || error;
  }
};

export const createJob = async (data: any) => {
  try {
    const response = await axios.post(`${API_URL}/v1/jobs/create`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error creating job:', error);
    throw error.response?.data || error;
  }
};

export const updateJob = async (id: string, data: any) => {
  try {
    const response = await axios.put(`${API_URL}/v1/jobs/${id}`, data);
    return response.data;
  } catch (error: any) {
    console.error('Error updating job:', error);
    throw error.response?.data || error;
  }
};

export const deleteJob = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/v1/jobs/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting job:', error);
    throw error.response?.data || error;
  }
};

// =====================================================
// APPLICATION APIs
// =====================================================
export const getApplications = async () => {
  try {
    const response = await axios.get(`${API_URL}/v1/applications`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching applications:', error);
    throw error.response?.data || error;
  }
};

export const updateApplicationStatus = async (id: string, status: string) => {
  try {
    const response = await axios.put(`${API_URL}/v1/applications/${id}`, { status });
    return response.data;
  } catch (error: any) {
    console.error('Error updating application status:', error);
    throw error.response?.data || error;
  }
};

// =====================================================
// BLOG APIs
// =====================================================
export const getBlogs = async () => {
  try {
    const response = await axios.get(`${API_URL}/v1/blogs`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching blogs:', error);
    throw error.response?.data || error;
  }
};

export const getBlogById = async (id: string) => {
  try {
    const response = await axios.get(`${API_URL}/v1/blogs/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching blog:', error);
    throw error.response?.data || error;
  }
};

export const createBlog = async (data: FormData) => {
  try {
    const response = await axios.post(`${API_URL}/v1/blogs/create`, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error creating blog:', error);
    throw error.response?.data || error;
  }
};

export const updateBlog = async (id: string, data: FormData) => {
  try {
    const response = await axios.put(`${API_URL}/v1/blogs/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error updating blog:', error);
    throw error.response?.data || error;
  }
};

export const deleteBlog = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/v1/blogs/${id}`);
    return response.data;
  } catch (error: any) {
    console.error('Error deleting blog:', error);
    throw error.response?.data || error;
  }
};

// =====================================================
// ADMIN APIs
// =====================================================
export const adminLogin = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_URL}/admin/login`, { email, password });
    return response.data;
  } catch (error: any) {
    console.error('Error during admin login:', error);
    throw error.response?.data || error;
  }
};

export const getAdminProfile = async (token: string) => {
  try {
    const response = await axios.get(`${API_URL}/admin/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching admin profile:', error);
    throw error.response?.data || error;
  }
};

export const updateAdminProfile = async (token: string, data: any) => {
  try {
    const response = await axios.put(`${API_URL}/admin/profile`, data, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error updating admin profile:', error);
    throw error.response?.data || error;
  }
};
