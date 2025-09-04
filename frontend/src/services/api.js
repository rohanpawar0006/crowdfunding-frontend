import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Function to set the authorization token for all subsequent requests
export const setAuthToken = (token) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        delete api.defaults.headers.common['Authorization'];
    }
};

// User Authentication
export const loginUser = (email, password) => api.post('/users/login', { email, password });
export const signupUser = (name, email, password) => api.post('/users', { name, email, password });

// Campaigns
export const getCampaigns = () => api.get('/campaigns');
export const getCampaignDetails = (id) => api.get(`/campaigns/${id}`);
export const createCampaign = (campaignData) => api.post('/campaigns', campaignData);

// Donations
export const createDonation = (donationData) => api.post('/donations', donationData);

// User Profile
export const getUserProfile = () => api.get('/users/profile');

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.message || error.message;
        return Promise.reject(new Error(message));
    }
);

export default api;
