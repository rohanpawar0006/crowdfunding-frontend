
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCampaigns } from '../services/api';
import CampaignCard from '../components/CampaignCard';
import { SearchIcon } from '../assets/icons/index.jsx';
import { EmblaCarousel } from '../components/Carousel';

const HomePage = () => {
    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');
    const [sortOrder, setSortOrder] = useState('Newly Created');

    useEffect(() => {
        const fetchCampaigns = async () => {
            try {
                const { data } = await getCampaigns();
                setCampaigns(data);
                setLoading(false);
            } catch (error) {
                setError(error.message);
                setLoading(false);
            }
        };
        fetchCampaigns();
    }, []);

    const categories = ['All', 'Technology', 'Arts', 'Community', 'Education', 'Health'];
    const sortOptions = ['Newly Created', 'Most Funded', 'Ending Soon'];

    const trendingCampaigns = campaigns
        .filter(campaign => campaign.status === 'approved')
        .sort((a, b) => (b.raised_amount / b.goal_amount) - (a.raised_amount / a.goal_amount))
        .slice(0, 4);

    const sortedAndFilteredCampaigns = campaigns
        .filter(campaign => {
            const matchesCategory = category === 'All' || campaign.category === category;
            const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch && campaign.status === 'approved';
        })
        .sort((a, b) => {
            switch (sortOrder) {
                case 'Most Funded':
                    return (b.raised_amount / b.goal_amount) - (a.raised_amount / a.goal_amount);
                case 'Ending Soon':
                    return new Date(a.deadline) - new Date(b.deadline);
                case 'Newly Created':
                default:
                    return new Date(b.created_at) - new Date(a.created_at);
            }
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

            {/* Trending Section */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Trending Campaigns</h2>
                    <EmblaCarousel>
                        {trendingCampaigns.map(campaign => (
                            <CampaignCard key={campaign.campaign_id} campaign={campaign} />
                        ))}
                    </EmblaCarousel>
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
                            {categories.map(cat => <option key={cat}>{cat}</option>)}                        </select>
                    </div>
                     <div className="w-full sm:w-auto sm:ml-4">
                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md"
                        >
                            {sortOptions.map(opt => <option key={opt}>{opt}</option>)}                        </select>
                    </div>
                </div>

                {/* Campaign Grid */}
                {loading ? (
                    <div>Loading...</div>
                ) : error ? (
                    <div>{error}</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {sortedAndFilteredCampaigns.map(campaign => (
                            <CampaignCard key={campaign.campaign_id} campaign={campaign} />
                        ))}
                    </div>
                )}
                {sortedAndFilteredCampaigns.length === 0 && !loading && <p className="text-center text-gray-500 col-span-full">No campaigns found. Try adjusting your filters!</p>}
            </main>
        </div>
    );
};

export default HomePage;
