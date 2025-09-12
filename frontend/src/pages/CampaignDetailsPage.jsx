import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getCampaignDetails, createDonation } from '../services/api';
import { formatCurrency, calculateDaysLeft } from '../utils/helpers';
import { callGeminiAPI } from '../utils/gemini';
import ProgressBar from '../components/ProgressBar';
import Tabs from '../components/Tabs';
import SocialShare from '../components/SocialShare';
import { ArrowLeftIcon, SparklesIcon } from '../assets/icons/index.jsx';
import toast from 'react-hot-toast';

const CampaignDetailsPage = ({ currentUser }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [campaign, setCampaign] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [donationAmount, setDonationAmount] = useState(25);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [summary, setSummary] = useState('');
    const [summaryError, setSummaryError] = useState('');
    const [comment, setComment] = useState('');

    useEffect(() => {
        const fetchCampaign = async () => {
            try {
                const { data } = await getCampaignDetails(id);
                setCampaign(data);
                setLoading(false);
            } catch (error) {
                setError('Error fetching campaign details');
                setLoading(false);
                toast.error('Error fetching campaign details');
            }
        };
        fetchCampaign();
    }, [id]);

    const handleDonation = async (e) => {
        e.preventDefault();
        if (!currentUser) {
            toast.error('Please log in to make a donation.');
            navigate('/login');
            return;
        }
        try {
            await createDonation({ 
                campaign_id: id, 
                amount: donationAmount, 
                payment_id: 'mock_payment_id' // Using mock payment id
            });
            toast.success('Thank you for your donation!');
            const { data } = await getCampaignDetails(id);
            setCampaign(data);
        } catch (error) {
            setError(error.message);
            toast.error(error.message);
        }
    };

    const handleSummarize = async () => {
        setIsSummarizing(true);
        setSummary('');
        setSummaryError('');
        try {
            const systemPrompt = "You are a helpful assistant for a crowdfunding platform. Your goal is to provide a very brief, one-paragraph summary of a campaign's story to help potential backers quickly understand the project's core mission.";
            const userQuery = `Summarize the following campaign story concisely: "${campaign.description}"`;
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
            toast.error("Sorry, we couldn't generate a summary at this time.");
        } finally {
            setIsSummarizing(false);
        }
    };

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (!comment.trim()) return;
        // Mock adding a comment
        const newComment = {
            user: currentUser,
            comment,
            date: new Date().toISOString(),
        };
        setCampaign(prev => ({ ...prev, comments: [newComment, ...prev.comments] }));
        setComment('');
        toast.success('Comment posted!');
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;
    if (!campaign) return <div>Campaign not found</div>;

    const tabs = [
        {
            name: 'Story',
            content: (
                <div>
                    <div className="flex justify-between items-center mb-4">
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
            )
        },
        {
            name: 'Updates',
            content: (
                <div className="space-y-6">
                    {campaign.updates && campaign.updates.length > 0 ? campaign.updates.map((update, index) => (
                        <div key={index} className="border-b pb-4">
                            <p className="text-sm text-gray-500">{new Date(update.date).toLocaleDateString()}</p>
                            <h3 className="font-semibold text-lg text-gray-800 mt-1">{update.title}</h3>
                            <p className="text-gray-600 mt-2">{update.content}</p>
                        </div>
                    )) : <p>No updates yet.</p>}
                </div>
            )
        },
        {
            name: 'Comments',
            content: (
                <div>
                    <form onSubmit={handleCommentSubmit} className="mb-6">
                        <textarea 
                            value={comment} 
                            onChange={e => setComment(e.target.value)} 
                            placeholder="Leave a comment..." 
                            className="w-full p-2 border rounded-md"
                            rows="3"
                        />
                        <button type="submit" className="mt-2 bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 transition duration-300">Post Comment</button>
                    </form>
                    <div className="space-y-4">
                        {campaign.comments && campaign.comments.length > 0 ? campaign.comments.map((comment, index) => (
                            <div key={index} className="flex items-start space-x-3">
                                <div className="flex-shrink-0">
                                    <img className="h-10 w-10 rounded-full" src={`https://i.pravatar.cc/150?u=${comment.user.name}`} alt="" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-gray-900">{comment.user.name}</p>
                                    <p className="text-sm text-gray-500">{new Date(comment.date).toLocaleDateString()}</p>
                                    <p className="mt-1 text-gray-700">{comment.comment}</p>
                                </div>
                            </div>
                        )) : <p>No comments yet.</p>}
                    </div>
                </div>
            )
        }
    ];
    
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
                        <img src={campaign.image} alt={campaign.title} className="w-full h-auto object-cover rounded-lg shadow-lg mb-6" loading="lazy"/>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                           <h1 className="text-3xl font-bold text-gray-800 mb-2">{campaign.title}</h1>
                           <p className="text-md text-gray-500 mb-6">Created by <span className="font-semibold text-teal-600">{campaign.created_by.name}</span></p>
                           <Tabs tabs={tabs} />
                        </div>

                        {/* Rewards Section */}
                        <div className="bg-white p-6 rounded-lg shadow-md mt-8">
                            <h2 className="text-xl font-semibold text-gray-700 border-b pb-2 mb-4">Rewards</h2>
                            <div className="space-y-4">
                                {campaign.rewards && campaign.rewards.map((reward, index) => (
                                    <div key={index} className="border rounded-lg p-4 hover:border-teal-500 transition-colors">
                                        <h3 className="font-bold text-lg text-gray-800">Pledge {formatCurrency(reward.amount)} or more</h3>
                                        <p className="font-semibold text-md text-gray-600 mt-1">{reward.title}</p>
                                        <p className="text-sm text-gray-500 mt-2">{reward.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Donation Card) */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
                            <ProgressBar value={campaign.raised_amount} max={campaign.goal_amount} />
                            <div className="flex justify-between items-center mt-3 text-gray-500 text-sm">
                                <span>Goal: {formatCurrency(campaign.goal_amount)}</span>
                                <span>{calculateDaysLeft(campaign.deadline)} Days Left</span>
                            </div>
                            <hr className="my-6" />
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Make a Donation</h3>
                            <form onSubmit={handleDonation}>
                                <div className="relative mb-4">
                                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">₹</span>
                                    <input type="number" value={donationAmount} onChange={(e) => setDonationAmount(e.target.value)}
                                        className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500" />
                                </div>
                                <button type="submit" className="w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 transition duration-300">Donate Now</button>
                            </form>

                            {/* Social Share Section */}
                            <div className="mt-8">
                                <SocialShare url={window.location.href} title={campaign.title} />
                            </div>

                            {/* Meet the Creator Section */}
                            <div className="bg-white p-6 rounded-lg shadow-md mt-8">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4">Meet the Creator</h3>
                                <div className="flex items-center space-x-4">
                                    <img src={campaign.created_by.avatar} alt={campaign.created_by.name} className="w-16 h-16 rounded-full" />
                                    <div>
                                        <p className="font-bold text-gray-800">{campaign.created_by.name}</p>
                                        <p className="text-sm text-gray-600">{campaign.created_by.bio}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CampaignDetailsPage;
