import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUserProfile } from '../services/api';
import ProgressBar from '../components/ProgressBar';
import { formatCurrency } from '../utils/helpers';
import { useSavedCampaigns } from '../context/SavedCampaignsContext';
import CampaignCard from '../components/CampaignCard';
import EditProfileModal from '../components/EditProfileModal';

const DashboardPage = ({ user, onProfileUpdate }) => {
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { savedCampaigns } = useSavedCampaigns();
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                const { data } = await getUserProfile();
                setProfileData(data);
                setLoading(false);
            } catch (error) {
                setError(error.message);
                setLoading(false);
            }
        };

        if (user) {
            fetchProfileData();
        }
    }, [user]);

    const getStatusChip = (status) => {
        switch(status) {
            case 'approved': return <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">Approved</span>;
            case 'pending': return <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-100 rounded-full">Pending</span>;
            case 'rejected': return <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">Rejected</span>;
            default: return null;
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;
    if (!profileData) return <div>No profile data</div>;

    const { campaigns, donations } = profileData;

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            {isEditModalOpen && <EditProfileModal user={user} onClose={() => setIsEditModalOpen(false)} onProfileUpdate={onProfileUpdate} />}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, {user.name}!</h1>
                        <p className="text-lg text-gray-600">Here's an overview of your activity on FundNest.</p>
                    </div>
                    <button onClick={() => setIsEditModalOpen(true)} className="bg-white text-gray-700 font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-gray-100 transition duration-300">Edit Profile</button>
                </div>

                {/* Saved Campaigns Section */}
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">My Saved Campaigns</h2>
                    {savedCampaigns.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {savedCampaigns.map(campaign => (
                                <CampaignCard key={campaign.campaign_id} campaign={campaign} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white p-6 rounded-lg shadow-md text-center">
                            <p className="text-gray-500">You haven't saved any campaigns yet. Click the heart icon on a campaign to save it!</p>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* My Campaigns Section */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">My Campaigns</h2>
                        {campaigns.length > 0 ? (
                            <div className="space-y-4">
                                {campaigns.map(campaign => (
                                    <Link to={`/campaign/${campaign._id}`} key={campaign._id} className="border rounded-lg p-4 flex items-start space-x-4 cursor-pointer hover:bg-gray-50 transition-colors">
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
                         {donations.length > 0 ? (
                            <div className="space-y-3">
                                {donations.map(donation => (
                                    <Link to={`/campaign/${donation.campaign_id._id}`} key={donation._id} className="border-b pb-3 flex justify-between items-center cursor-pointer hover:bg-gray-50 -mx-6 px-6 py-2">
                                        <div>
                                            <p className="font-semibold text-gray-700">You donated to <span className="text-teal-600">{donation.campaign_id.title}</span></p>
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

export default DashboardPage;
