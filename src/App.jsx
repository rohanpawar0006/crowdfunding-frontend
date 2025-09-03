import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useNavigate, useParams } from 'react-router-dom';

// --- Helper Functions & Mock Data ---

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const calculateDaysLeft = (deadline) => {
  const diff = new Date(deadline) - new Date();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
};

// --- Gemini API Integration (Mock) ---
const callGeminiAPI = async (payload) => {
    console.log("Making mock API call with payload:", payload);
    const apiKey = ""; // In a real app, this would be handled securely.
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    await new Promise(resolve => setTimeout(resolve, 1500));

    const userPrompt = payload.contents[0].parts[0].text;

    if (userPrompt.includes("Summarize the following campaign story")) {
        return {
            candidates: [{
                content: {
                    parts: [{
                        text: "This campaign aims to build and stock a community library in a remote Ghanaian village, providing vital educational resources for all ages to improve literacy and create new learning opportunities."
                    }]
                }
            }]
        };
    }

    if (userPrompt.includes("Generate a compelling crowdfunding campaign")) {
        const mockResponseObject = {
            title: "Project Pawsitive: A Safe Haven for City Strays",
            description: `In the bustling heart of our city, countless stray animals roam the streets, searching for food, shelter, and a bit of kindness. Project Pawsitive is our answer to their silent pleas.\n\nWe aim to establish a dedicated shelter and a mobile response unit to rescue, rehabilitate, and rehome stray dogs and cats. Our mission is to provide immediate medical care, nutritious food, and a safe, loving environment where these animals can heal before finding their forever families.\n\nYour contribution will directly fund a mobile clinic for on-site vet care, the construction of warm, clean kennels, and community outreach programs to promote responsible pet ownership. Join us in transforming their lives, one paw at a time.`
        };
        return {
            candidates: [{
                content: {
                    parts: [{
                        text: JSON.stringify(mockResponseObject)
                    }]
                }
            }]
        };
    }

    return { candidates: [{ content: { parts: [{ text: "This is a default mock response from the AI." }] } }] };
};


// --- Mock Data ---
const MOCK_USERS = {
    "user1": { user_id: "user1", name: "Alice", email: "alice@example.com" },
    "user2": { user_id: "user2", name: "Bob", email: "bob@example.com" },
};

const MOCK_CAMPAIGNS = [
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


// --- SVG Icons ---
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const UserCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-600 hover:text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const SparklesIcon = ({ className = "h-5 w-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.934L13.033 17.256A1 1 0 0112 18V2z" clipRule="evenodd" />
    </svg>
);

const LoadingSpinner = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


// --- Reusable Components ---

const ProgressBar = ({ value, max }) => {
  const percentage = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-teal-700">{formatCurrency(value)} raised</span>
        <span className="text-sm font-medium text-gray-700">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className="bg-teal-500 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
};

const CampaignCard = ({ campaign }) => {
  const daysLeft = calculateDaysLeft(campaign.deadline);
  return (
    <Link to={`/campaign/${campaign.campaign_id}`} className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <img src={campaign.image} alt={campaign.title} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-teal-600 uppercase">{campaign.category}</span>
        <h3 className="text-lg font-bold text-gray-800 mt-1 mb-2 flex-grow">{campaign.title}</h3>
        <p className="text-sm text-gray-600 mb-4">by {campaign.created_by.name}</p>
        <div className="w-full mt-auto">
          <ProgressBar value={campaign.raised_amount} max={campaign.goal_amount} />
          <div className="flex justify-between items-center mt-3 text-gray-500 text-sm">
            <span>Goal: {formatCurrency(campaign.goal_amount)}</span>
            <span>{daysLeft} Days Left</span>
          </div>
        </div>
      </div>
    </Link>
  );
};


// --- Page Components ---

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
      onLogout();
      navigate('/');
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-teal-600 cursor-pointer">FundNest</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/create" className="hidden sm:block bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition duration-300 text-sm">Start a Campaign</Link>
            {user ? (
              <>
                <Link to="/dashboard" title="Dashboard">
                    <UserCircleIcon />
                </Link>
                <button onClick={handleLogoutClick} className="text-sm text-gray-600 hover:text-teal-600">Log out</button>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="text-sm font-semibold text-gray-700 hover:text-teal-600">Log in</Link>
                <Link to="/signup" className="bg-gray-800 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-700 transition duration-300 text-sm">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

const HomePage = ({ campaigns }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');

    const categories = ['All', 'Technology', 'Arts', 'Community', 'Education', 'Health'];

    const filteredCampaigns = campaigns.filter(campaign => {
        const matchesCategory = category === 'All' || campaign.category === category;
        const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch && campaign.status === 'approved';
    });

    return (
        <div className="bg-gray-50">
            {/* Hero Section */}
            <section className="bg-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">Bring Your Ideas to Life</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">The platform where innovative ideas get the funding they deserve. Start your journey or back a creator today.</p>
                    <Link to="/create" className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 transition duration-300">Start a Campaign</Link>
                </div>
            </section>

            {/* Main Content */}
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Filters */}
                <div className="mb-8 p-4 bg-white rounded-lg shadow-md flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                    <div className="relative flex-grow w-full sm:w-auto">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon />
                        </div>
                        <input
                            type="text"
                            placeholder="Search for campaigns..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                        />
                    </div>
                    <div className="w-full sm:w-auto sm:ml-4">
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md"
                        >
                            {categories.map(cat => <option key={cat}>{cat}</option>)}
                        </select>
                    </div>
                </div>

                {/* Campaign Grid */}
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCampaigns.map(campaign => (
                        <CampaignCard key={campaign.campaign_id} campaign={campaign} />
                    ))}
                </div>
                {filteredCampaigns.length === 0 && <p className="text-center text-gray-500 col-span-full">No campaigns found. Try adjusting your filters!</p>}
            </main>
        </div>
    );
};

const CampaignDetailsPage = ({ campaigns, currentUser }) => {
    const { id } = useParams();
    const campaign = campaigns.find(c => c.campaign_id === id);
    const navigate = useNavigate();

    const [donationAmount, setDonationAmount] = useState(25);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [summary, setSummary] = useState('');
    const [summaryError, setSummaryError] = useState('');

    if (!campaign) {
        return <div>Campaign not found</div>;
    }

    const percentage = Math.round((campaign.raised_amount / campaign.goal_amount) * 100);
    const daysLeft = calculateDaysLeft(campaign.deadline);

    const handleDonation = (e) => {
        e.preventDefault();
        if (!currentUser) {
            alert('Please log in to make a donation.');
            navigate('/login');
            return;
        }
        alert(`Thank you for your donation of ${formatCurrency(donationAmount)}!`);
        // In a real app, this would trigger a payment flow and update the database.
    };

    const handleSummarize = async () => {
        setIsSummarizing(true);
        setSummary('');
        setSummaryError('');
        try {
            const systemPrompt = "You are a helpful assistant for a crowdfunding platform. Your goal is to provide a very brief, one-paragraph summary of a campaign's story to help potential backers quickly understand the project's core mission.";
            const userQuery = `Summarize the following campaign story concisely: \"${campaign.description}\"`;
            const payload = {
                contents: [{ parts: [{ text: userQuery }] }],
                systemInstruction: { parts: [{ text: systemPrompt }] },
            };
            const response = await callGeminiAPI(payload);
            const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
                setSummary(text);
            } else {
                throw new Error("Failed to generate summary.");
            }
        } catch (error) {
            console.error("Error summarizing campaign:", error);
            setSummaryError("Sorry, we couldn't generate a summary at this time.");
        } finally {
            setIsSummarizing(false);
        }
    };
    
    return (
        <div className="bg-gray-50 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
                    <ArrowLeftIcon />
                    Back to Campaigns
                </Link>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                    {/* Left Column */}
                    <div className="lg:col-span-2">
                        <img src={campaign.image} alt={campaign.title} className="w-full h-auto object-cover rounded-lg shadow-lg mb-6"/>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                           <h1 className="text-3xl font-bold text-gray-800 mb-2">{campaign.title}</h1>
                           <p className="text-md text-gray-500 mb-6">Created by <span className="font-semibold text-teal-600">{campaign.created_by.name}</span></p>
                           
                           <div className="flex justify-between items-center border-b pb-2 mb-4">
                                <h2 className="text-xl font-semibold text-gray-700">Story</h2>
                                <button
                                    onClick={handleSummarize}
                                    disabled={isSummarizing}
                                    className="flex items-center justify-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-full text-teal-700 bg-teal-100 hover:bg-teal-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                                >
                                    {isSummarizing ? (
                                        <><svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-teal-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Summarizing...</>
                                    ) : (
                                        <><SparklesIcon className="h-4 w-4 mr-1.5" />Summarize Story ✨</>
                                    )}
                                </button>
                           </div>

                           {summary && (
                               <div className="bg-teal-50 border-l-4 border-teal-400 p-4 mb-4 rounded-r-lg">
                                   <p className="text-sm text-teal-800 italic">{summary}</p>
                               </div>
                           )}
                           {summaryError && (
                                <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4 rounded-r-lg">
                                   <p className="text-sm text-red-800">{summaryError}</p>
                               </div>
                           )}
                           
                           <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{campaign.description}</p>
                        </div>
                    </div>

                    {/* Right Column (Donation Card) */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
                            <ProgressBar value={campaign.raised_amount} max={campaign.goal_amount} />
                            <div className="flex justify-between items-center mt-3 text-gray-500 text-sm">
                                <span>Goal: {formatCurrency(campaign.goal_amount)}</span>
                                <span>{daysLeft} Days Left</span>
                            </div>
                            <hr className="my-6" />
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Make a Donation</h3>
                            <form onSubmit={handleDonation}>
                                <div className="relative mb-4">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">$</span>
                                    <input type="number" value={donationAmount} onChange={(e) => setDonationAmount(e.target.value)}
                                        className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500" />
                                </div>
                                <button type="submit" className="w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 transition duration-300">Donate Now</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AuthPage = ({ isLogin, onAuth }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            // Mock login: Check if user exists
            const user = Object.values(MOCK_USERS).find(u => u.email === email);
            if (user) {
                onAuth(user);
                navigate('/dashboard');
            } else {
                alert('User not found.');
            }
        } else {
            // Mock signup
            const newUser = { user_id: `user${Date.now()}`, name, email };
            MOCK_USERS[newUser.user_id] = newUser; // Add to our mock DB
            onAuth(newUser);
            navigate('/dashboard');
        }
    };
    
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <Link to="/" className="text-center text-4xl font-extrabold text-teal-600 cursor-pointer">FundNest</Link>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">{isLogin ? 'Sign in to your account' : 'Create a new account'}</h2>
            </div>
            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {!isLogin && (
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                                <div className="mt-1">
                                    <input id="name" name="name" type="text" required value={name} onChange={e => setName(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                                </div>
                            </div>
                        )}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                            <div className="mt-1">
                                <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="password"className="block text-sm font-medium text-gray-700">Password</label>
                            <div className="mt-1">
                                <input id="password" name="password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                            </div>
                        </div>
                        <div>
                            <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500">
                                {isLogin ? 'Sign in' : 'Sign up'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

const CreateCampaignPage = ({ onCreateCampaign }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [goal, setGoal] = useState('');
    const [deadline, setDeadline] = useState('');
    const [category, setCategory] = useState('Technology');
    const [idea, setIdea] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generationError, setGenerationError] = useState('');
    const navigate = useNavigate();

    const handleGenerateDetails = async () => {
        if (!idea) {
            setGenerationError("Please enter an idea first.");
            return;
        }
        setIsGenerating(true);
        setGenerationError('');
        try {
            const systemPrompt = "You are an expert copywriter for a crowdfunding platform. Given a user's basic idea, generate a compelling and emotionally resonant campaign title and a detailed story (description). The response MUST be a JSON object with two keys: 'title' and 'description'.";
            const userQuery = `Generate a compelling crowdfunding campaign for the following idea: \"${idea}\"`;
            const payload = {
                contents: [{ parts: [{ text: userQuery }] }],
                generationConfig: { responseMimeType: "application/json" },
                systemInstruction: { parts: [{ text: systemPrompt }] }
            };

            const response = await callGeminiAPI(payload);
            const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
                const parsed = JSON.parse(text);
                setTitle(parsed.title || '');
                setDescription(parsed.description || '');
            } else {
                throw new Error("Failed to generate campaign details.");
            }
        } catch (error) {
            console.error("Error generating campaign details:", error);
            setGenerationError("Sorry, we couldn't generate details at this time. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        const newCampaign = {
            campaign_id: `camp${Date.now()}`,
            title, description, 
            goal_amount: parseFloat(goal),
            deadline, category,
            raised_amount: 0,
            image: `https://placehold.co/600x400/8b5cf6/ffffff?text=${title.replace(/\s+/g, '+')}`,
            status: 'pending',
        };
        onCreateCampaign(newCampaign);
        alert('Campaign submitted for approval!');
        navigate('/dashboard');
    }

    return (
        <div className="bg-gray-50 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                <div className="bg-white p-8 rounded-lg shadow-md">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Start a New Campaign</h1>
                    
                    {/* AI Assistant Section */}
                    <div className="bg-teal-50 p-4 rounded-lg mb-8 border border-teal-200">
                        <h2 className="text-lg font-semibold text-gray-800 mb-2 flex items-center">
                            <SparklesIcon className="h-6 w-6 mr-2 text-teal-500" />
                            AI Campaign Assistant
                        </h2>
                        <p className="text-sm text-gray-600 mb-3">Stuck? Describe your idea in a few words and let our AI help you get started.</p>
                        <div className="flex flex-col sm:flex-row sm:space-x-2">
                             <input type="text" value={idea} onChange={e => setIdea(e.target.value)}
                                   placeholder="e.g., A community garden for my neighborhood"
                                   className="flex-grow mb-2 sm:mb-0 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                             <button type="button" onClick={handleGenerateDetails} disabled={isGenerating}
                                     className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-teal-300 disabled:cursor-not-allowed">
                                {isGenerating ? <LoadingSpinner /> : 'Generate Details ✨'}
                             </button>
                        </div>
                        {generationError && <p className="text-xs text-red-600 mt-2">{generationError}</p>}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Campaign Title</label>
                            <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required
                                   className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                        </div>
                         <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Story</label>
                            <textarea id="description" rows="6" value={description} onChange={e => setDescription(e.target.value)} required
                                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                             <div>
                                <label htmlFor="goal" className="block text-sm font-medium text-gray-700">Goal Amount ($)</label>
                                <input type="number" id="goal" value={goal} onChange={e => setGoal(e.target.value)} required
                                       className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                            </div>
                            <div>
                                <label htmlFor="deadline" className="block text-sm font-medium text-gray-700">End Date</label>
                                <input type="date" id="deadline" value={deadline} onChange={e => setDeadline(e.target.value)} required
                                       className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                            </div>
                        </div>
                         <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                            <select id="category" value={category} onChange={e => setCategory(e.target.value)}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md">
                                <option>Technology</option><option>Arts</option><option>Community</option><option>Education</option><option>Health</option>
                            </select>
                        </div>
                        <div className="text-right">
                             <button type="button" onClick={() => navigate(-1)} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300">Cancel</button>
                             <button type="submit" className="bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600">Submit for Review</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

const DashboardPage = ({ user, allCampaigns }) => {
    // Find campaigns created by the current user
    const userCampaigns = allCampaigns.filter(campaign => campaign.created_by.user_id === user.user_id);
    
    // Find donations made by the current user
    const userDonations = allCampaigns.flatMap(campaign => 
        campaign.donations
            .filter(donation => donation.user_id === user.user_id)
            .map(donation => ({ ...donation, campaignTitle: campaign.title, campaignId: campaign.campaign_id }))
    );

    const getStatusChip = (status) => {
        switch(status) {
            case 'approved': return <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">Approved</span>;
            case 'pending': return <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-100 rounded-full">Pending</span>;
            case 'rejected': return <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">Rejected</span>;
            default: return null;
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, {user.name}!</h1>
                <p className="text-lg text-gray-600 mb-8">Here's an overview of your activity on FundNest.</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* My Campaigns Section */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">My Campaigns</h2>
                        {userCampaigns.length > 0 ? (
                            <div className="space-y-4">
                                {userCampaigns.map(campaign => (
                                    <Link to={`/campaign/${campaign.campaign_id}`} key={campaign.campaign_id} className="border rounded-lg p-4 flex items-start space-x-4 cursor-pointer hover:bg-gray-50 transition-colors">
                                        <img src={campaign.image} alt={campaign.title} className="w-24 h-16 object-cover rounded-md" />
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-center">
                                                <h3 className="font-bold text-gray-700">{campaign.title}</h3>
                                                {getStatusChip(campaign.status)}
                                            </div>
                                            <ProgressBar value={campaign.raised_amount} max={campaign.goal_amount} />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">You haven't created any campaigns yet.</p>
                        )}
                         <Link to="/create" className="mt-6 w-full bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition duration-300 block text-center">
                            Create a New Campaign
                        </Link>
                    </div>

                    {/* My Donations Section */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">My Donations</h2>
                         {userDonations.length > 0 ? (
                            <div className="space-y-3">
                                {userDonations.map(donation => (
                                    <Link to={`/campaign/${donation.campaignId}`} key={donation.donation_id} className="border-b pb-3 flex justify-between items-center cursor-pointer hover:bg-gray-50 -mx-6 px-6 py-2">
                                        <div>
                                            <p className="font-semibold text-gray-700">You donated to <span className="text-teal-600">{donation.campaignTitle}</span></p>
                                            <p className="text-sm text-gray-500">{new Date(donation.date).toLocaleDateString()}</p>
                                        </div>
                                        <span className="font-bold text-lg text-green-600">{formatCurrency(donation.amount)}</span>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">You haven't made any donations yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Main App Component ---

function App() {
  const [campaigns, setCampaigns] = useState(MOCK_CAMPAIGNS);
  const [currentUser, setCurrentUser] = useState(null); // Mock user session: null means logged out

  const handleAuth = (user) => {
      setCurrentUser(user);
  }

  const handleLogout = () => {
      setCurrentUser(null);
  }

  const handleCreateCampaign = (newCampaignData) => {
      const newCampaign = {
          ...newCampaignData,
          created_by: currentUser,
          donations: []
      };
      setCampaigns(prevCampaigns => [newCampaign, ...prevCampaigns]);
  };

  return (
    <div className="font-sans">
        <Header user={currentUser} onLogout={handleLogout} />
        <Routes>
            <Route path="/" element={<HomePage campaigns={campaigns} />} />
            <Route path="/campaign/:id" element={<CampaignDetailsPage campaigns={campaigns} currentUser={currentUser} />} />
            <Route path="/login" element={<AuthPage isLogin={true} onAuth={handleAuth} />} />
            <Route path="/signup" element={<AuthPage isLogin={false} onAuth={handleAuth} />} />
            <Route path="/create" element={currentUser ? <CreateCampaignPage onCreateCampaign={handleCreateCampaign}/> : <AuthPage isLogin={true} onAuth={handleAuth} />} />
            <Route path="/dashboard" element={currentUser ? <DashboardPage user={currentUser} allCampaigns={campaigns} /> : <AuthPage isLogin={true} onAuth={handleAuth} />} />
        </Routes>
    </div>
  );
}

export default function Root() {
    return (
        <Router>
            <App />
        </Router>
    )
}