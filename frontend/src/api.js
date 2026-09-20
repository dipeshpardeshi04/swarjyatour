import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.DEV ? 'http://localhost:3001/api' : 'https://swarjyatour.vercel.app/api',
});

// Cars
export const getCars = async () => {
  const response = await api.get('/cars');
  return response.data;
};

export const addCar = async (data) => {
  const response = await api.post('/cars', data);
  return response.data;
};

export const updateCar = async (id, data) => {
  const response = await api.put(`/cars/${id}`, data);
  return response.data;
};

export const deleteCar = async (id) => {
  const response = await api.delete(`/cars/${id}`);
  return response.data;
};

// Packages
export const getPackages = async () => {
  const response = await api.get('/packages');
  return response.data;
};

export const addPackage = async (data) => {
  const response = await api.post('/packages', data);
  return response.data;
};

export const updatePackage = async (id, data) => {
  const response = await api.put(`/packages/${id}`, data);
  return response.data;
};

export const deletePackage = async (id) => {
  const response = await api.delete(`/packages/${id}`);
  return response.data;
};

// Enquiries
export const getEnquiries = async () => {
  const response = await api.get('/enquiries');
  return response.data;
};

export const submitEnquiry = async (data) => {
  const response = await api.post('/enquiries', data);
  return response.data;
};

export const deleteEnquiry = async (id) => {
  const response = await api.delete(`/enquiries/${id}`);
  return response.data;
};

// Reviews
export const getReviews = async () => {
  const response = await api.get('/reviews');
  return response.data;
};

export const updateReviewStatus = async (id, approved) => {
  const response = await api.put(`/reviews/${id}`, { approved });
  return response.data;
};

export const deleteReview = async (id) => {
  const response = await api.delete(`/reviews/${id}`);
  return response.data;
};

// Admin
export const adminLogin = async (password) => {
  const response = await api.post('/admin/login', { password });
  return response.data;
};

export default api;
