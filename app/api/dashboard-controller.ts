import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://trekventobackend-production.up.railway.app/api';

// Get Dashboard Stats
export const getDashboardStats = async (startDate?: string, endDate?: string) => {
  try {
    const params: any = {};
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;

    const response = await axios.get(`${API_URL}/dashboard/stats`, { params });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching dashboard stats:', error);
    throw error.response?.data || error;
  }
};

// Get Revenue Chart Data
export const getRevenueChartData = async (year?: number) => {
  try {
    const params: any = {};
    if (year) params.year = year;

    const response = await axios.get(`${API_URL}/dashboard/revenue-chart`, { params });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching revenue chart data:', error);
    throw error.response?.data || error;
  }
};

// Get Bookings Chart Data
export const getBookingsChartData = async (year?: number) => {
  try {
    const params: any = {};
    if (year) params.year = year;

    const response = await axios.get(`${API_URL}/dashboard/bookings-chart`, { params });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching bookings chart data:', error);
    throw error.response?.data || error;
  }
};

// Get Popular Packages
export const getPopularPackages = async (limit: number = 10) => {
  try {
    const response = await axios.get(`${API_URL}/dashboard/popular-packages`, {
      params: { limit }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching popular packages:', error);
    throw error.response?.data || error;
  }
};

// Get Recent Bookings
export const getRecentBookings = async (limit: number = 10, status?: string) => {
  try {
    const params: any = { limit };
    if (status) params.status = status;

    const response = await axios.get(`${API_URL}/dashboard/recent-bookings`, { params });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching recent bookings:', error);
    throw error.response?.data || error;
  }
};

// Get Upcoming Tours
export const getUpcomingTours = async (limit: number = 10, days: number = 14) => {
  try {
    const response = await axios.get(`${API_URL}/dashboard/upcoming-tours`, {
      params: { limit, days }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching upcoming tours:', error);
    throw error.response?.data || error;
  }
};

// Get Category Distribution
export const getCategoryDistribution = async () => {
  try {
    const response = await axios.get(`${API_URL}/dashboard/category-distribution`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching category distribution:', error);
    throw error.response?.data || error;
  }
};

// Get Customer Growth Data
export const getCustomerGrowthData = async (year?: number) => {
  try {
    const params: any = {};
    if (year) params.year = year;

    const response = await axios.get(`${API_URL}/dashboard/customer-growth`, { params });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching customer growth data:', error);
    throw error.response?.data || error;
  }
};

// Get Top Customers
export const getTopCustomers = async (limit: number = 10) => {
  try {
    const response = await axios.get(`${API_URL}/dashboard/top-customers`, {
      params: { limit }
    });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching top customers:', error);
    throw error.response?.data || error;
  }
};

// Get Recent Leads
export const getRecentLeads = async (limit: number = 10, status?: string) => {
  try {
    const params: any = { limit };
    if (status) params.status = status;

    const response = await axios.get(`${API_URL}/dashboard/recent-leads`, { params });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching recent leads:', error);
    throw error.response?.data || error;
  }
};

// Get Lead Conversion Data
export const getLeadConversionData = async () => {
  try {
    const response = await axios.get(`${API_URL}/dashboard/lead-conversion`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching lead conversion data:', error);
    throw error.response?.data || error;
  }
};

// Get Performance Metrics
export const getPerformanceMetrics = async () => {
  try {
    const response = await axios.get(`${API_URL}/dashboard/performance-metrics`);
    return response.data;
  } catch (error: any) {
    console.error('Error fetching performance metrics:', error);
    throw error.response?.data || error;
  }
};
