
export const MOCK_USERS = {
    "user1": { user_id: "user1", name: "Alice", email: "alice@example.com" },
    "user2": { user_id: "user2", name: "Bob", email: "bob@example.com" },
};

export const MOCK_CAMPAIGNS = [
  {
    campaign_id: 'camp1',
    title: 'Community Library for a Ghanaian Village',
    description: 'Our goal is to build a library in the village of Wli, Ghana, providing access to books and educational materials for over 500 children and adults. Education is the key to breaking the cycle of poverty, and this library will be a beacon of hope and knowledge for the entire community. Funds will go towards construction, book acquisition, and solar panels for electricity.',
    goal_amount: 15000,
    raised_amount: 9250,
    image: 'https://placehold.co/600x400/34d399/ffffff?text=Community+Library',
    created_by: MOCK_USERS["user1"], // Alice created this
    category: 'Education',
    deadline: '2025-10-20',
    status: 'approved',
    donations: [
        { donation_id: 'd1', user_id: 'user2', amount: 50, date: '2025-09-01' }, // Bob donated
        { donation_id: 'd2', user_id: 'user_anonymous', amount: 25, date: '2025-09-02' }
    ]
  },
  {
    campaign_id: 'camp2',
    title: 'Eco-Friendly Drone for Wildlife Conservation',
    description: 'We are developing a solar-powered drone capable of monitoring endangered species in remote areas without disturbing their habitats. This technology will help park rangers track poaching activities and study animal behavior more effectively. Your support will fund the final prototype and field testing.',
    goal_amount: 25000,
    raised_amount: 24500,
    image: 'https://placehold.co/600x400/fbbf24/ffffff?text=Eco+Drone',
    created_by: { user_id: "user3", name: "Charlie" },
    category: 'Technology',
    deadline: '2025-09-15',
    status: 'approved',
    donations: [
        { donation_id: 'd3', user_id: 'user1', amount: 100, date: '2025-08-25' }, // Alice donated
    ]
  },
  {
    campaign_id: 'camp3',
    title: 'Independent Sci-Fi Film: \'The Last Stargazer\'',
    description: 'Help us bring \'The Last Stargazer\' to life! It\'s a short film about an astronomer on a lonely outpost who makes a discovery that could change humanity forever. We have a passionate crew and a great script, but we need your help with production costs, including equipment rental and post-production effects.',
    goal_amount: 8000,
    raised_amount: 3100,
    image: 'https://placehold.co/600x400/60a5fa/ffffff?text=Sci-Fi+Film',
    created_by: { user_id: "user4", name: "Diana" },
    category: 'Arts',
    deadline: '2025-11-01',
    status: 'approved',
    donations: []
  },
   {
    campaign_id: 'camp4',
    title: 'Mobile Soup Kitchen for Downtown',
    description: 'Our mission is to launch a mobile soup kitchen that delivers hot, nutritious meals to the homeless population in our city center. This project aims to provide not just food, but also a moment of connection and dignity for our most vulnerable neighbors. Funds will purchase the van, kitchen equipment, and initial food supplies.',
    goal_amount: 12000,
    raised_amount: 1200,
    image: 'https://placehold.co/600x400/f87171/ffffff?text=Soup+Kitchen',
    created_by: MOCK_USERS["user2"], // Bob created this
    category: 'Community',
    deadline: '2025-10-30',
    status: 'pending',
    donations: []
  },
];
