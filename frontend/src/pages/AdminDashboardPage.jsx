import React, { useState, useEffect } from 'react';
import { getCampaigns, updateCampaignStatus } from '../services/api';
import toast from 'react-hot-toast';

const AdminDashboardPage = () => {
    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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

    const handleUpdateStatus = async (id, status) => {
        try {
            await updateCampaignStatus(id, status);
            setCampaigns(campaigns.map(c => c.campaign_id === id ? { ...c, status } : c));
            toast.success(`Campaign ${status}`);
        } catch (error) {
            toast.error(error.message);
        }
    };

    const pendingCampaigns = campaigns.filter(c => c.status === 'pending');

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Pending Campaigns</h2>
                    {pendingCampaigns.length > 0 ? (
                        <div className="space-y-4">
                            {pendingCampaigns.map(campaign => (
                                <div key={campaign.campaign_id} className="border rounded-lg p-4 flex items-center justify-between">
                                    <div>
                                        <h3 className="font-bold text-gray-700">{campaign.title}</h3>
                                        <p className="text-sm text-gray-500">by {campaign.created_by.name}</p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button onClick={() => handleUpdateStatus(campaign.campaign_id, 'approved')} className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300">Approve</button>
                                        <button onClick={() => handleUpdateStatus(campaign.campaign_id, 'rejected')} className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300">Reject</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">No pending campaigns.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardPage;
