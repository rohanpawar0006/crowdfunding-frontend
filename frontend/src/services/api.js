import { MOCK_CAMPAIGNS, MOCK_USERS } from '../data/mockData.js';

// A helper to simulate network delay
const delay = (ms) => new Promise(res => setTimeout(res, ms));

// Mock a "logged in" user. In a real app, this would be managed by a context or auth service.
// Let's default to user1 (Alice) being logged in.
let currentUser = MOCK_USERS['user1'];

export const setAuthToken = (token) => {
    console.log('Mock setAuthToken called with:', token);
};

export const getCampaigns = async () => {
    await delay(500);
    return { data: MOCK_CAMPAIGNS };
};

export const getCampaignDetails = async (campaignId) => {
    await delay(400);
    const campaign = MOCK_CAMPAIGNS.find(c => c.campaign_id === campaignId);
    if (campaign) {
        return { data: campaign };
    }
    throw new Error('Campaign not found');
};

export const createDonation = async ({ campaign_id, amount }) => {
    await delay(700);
    if (!currentUser) {
        throw new Error('Please log in to make a donation.');
    }
    const campaignIndex = MOCK_CAMPAIGNS.findIndex(c => c.campaign_id === campaign_id);
    if (campaignIndex > -1) {
        MOCK_CAMPAIGNS[campaignIndex].raised_amount += Number(amount);
        if (MOCK_CAMPAIGNS[campaignIndex].donations) {
            MOCK_CAMPAIGNS[campaignIndex].donations.push({
                donation_id: `d${Date.now()}`,
                user_id: currentUser.user_id,
                amount: Number(amount),
                date: new Date().toISOString(),
            });
        }
        return { data: MOCK_CAMPAIGNS[campaignIndex] };
    }
    throw new Error('Campaign not found');
};

export const createCampaign = async (campaignData) => {
    await delay(800);
    if (!currentUser) {
        throw new Error('Please log in to create a campaign.');
    }
    const newCampaign = {
        campaign_id: `camp${MOCK_CAMPAIGNS.length + 1}`,
        created_by: { user_id: currentUser.user_id, name: currentUser.name, email: currentUser.email },
        ...campaignData,
        raised_amount: 0,
        donations: [],
        status: 'pending',
        created_at: new Date().toISOString(),
    };
    MOCK_CAMPAIGNS.push(newCampaign);
    return { data: newCampaign };
};

export const updateCampaignStatus = async (campaignId, status) => {
    await delay(500);
    const campaignIndex = MOCK_CAMPAIGNS.findIndex(c => c.campaign_id === campaignId);
    if (campaignIndex > -1) {
        MOCK_CAMPAIGNS[campaignIndex].status = status;
        return { data: MOCK_CAMPAIGNS[campaignIndex] };
    }
    throw new Error('Campaign not found');
};

export const getUserProfile = async () => {
    await delay(300);
    if (!currentUser) {
        throw new Error('User not logged in');
    }
    // The DashboardPage expects campaigns and donations for the current user.
    const campaigns = MOCK_CAMPAIGNS.filter(c => c.created_by.user_id === currentUser.user_id);
    const donations = MOCK_CAMPAIGNS.flatMap(campaign =>
        (campaign.donations || [])
            .filter(donation => donation.user_id === currentUser.user_id)
            // The DashboardPage expects a specific shape for donations
            .map(d => ({ ...d, _id: `don${Math.random()}`, campaign_id: { _id: campaign.campaign_id, title: campaign.title } }))
    );
    return { data: { ...currentUser, campaigns, donations } };
};

export const updateUserProfile = async ({ name, email }) => {
    await delay(600);
    if (!currentUser) {
        throw new Error('User not logged in');
    }
    const userToUpdate = MOCK_USERS[currentUser.user_id];
    if (userToUpdate) {
        userToUpdate.name = name;
        userToUpdate.email = email;
        // Also update the global currentUser mock
        currentUser.name = name;
        currentUser.email = email;
        return { data: userToUpdate };
    }
    throw new Error('User could not be updated.');
};

export const login = async (email, password) => {
    await delay(500);
    const user = Object.values(MOCK_USERS).find(u => u.email === email);
    if (user) {
        currentUser = user;
        return { data: user };
    }
    throw new Error('Invalid credentials');
};

export const signupUser = async (name, email, password) => {
    await delay(500);
    const newUser = {
        user_id: `user${Object.keys(MOCK_USERS).length + 1}`,
        name,
        email,
        password, // In a real app, hash this!
        profile_picture: 'https://via.placeholder.com/150',
        bio: 'New user',
        created_at: new Date().toISOString(),
    };
    MOCK_USERS[newUser.user_id] = newUser;
    currentUser = newUser; // Log in the new user
    return { data: newUser };
};

export const getCurrentUser = async () => {
    await delay(50);
    return { data: currentUser };
};