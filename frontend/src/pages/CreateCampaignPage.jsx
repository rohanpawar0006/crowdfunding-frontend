import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCampaign } from '../services/api';
import { SparklesIcon, LoadingSpinner } from '../assets/icons/index.jsx';
import { callGeminiAPI } from '../utils/gemini';
import toast from 'react-hot-toast';

const CreateCampaignPage = ({ currentUser }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [goal, setGoal] = useState('');
    const [deadline, setDeadline] = useState('');
    const [category, setCategory] = useState('Technology');
    const [image, setImage] = useState('');
    const [idea, setIdea] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generationError, setGenerationError] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleGenerateDetails = async () => {
        if (!idea) {
            setGenerationError("Please enter an idea first.");
            toast.error("Please enter an idea first.");
            return;
        }
        setIsGenerating(true);
        setGenerationError('');
        try {
            const systemPrompt = "You are an expert copywriter for a crowdfunding platform. Given a user's basic idea, generate a compelling and emotionally resonant campaign title and a detailed story (description). The response MUST be a JSON object with two keys: 'title' and 'description'.";
            const userQuery = `Generate a compelling crowdfunding campaign for the following idea: "${idea}"`;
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
                toast.success("Campaign details generated!");
            } else {
                throw new Error("Failed to generate campaign details.");
            }
        } catch (error) {
            console.error("Error generating campaign details:", error);
            setGenerationError("Sorry, we couldn't generate details at this time. Please try again.");
            toast.error("Sorry, we couldn't generate details at this time. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const newCampaign = {
                title,
                description,
                goal_amount: parseFloat(goal),
                deadline,
                category,
                image: image || `https://placehold.co/600x400/8b5cf6/ffffff?text=${title.replace(/\s+/g, '+')}`,
            };
            await createCampaign(newCampaign);
            toast.success('Campaign submitted for approval!');
            navigate('/dashboard');
        } catch (error) {
            setError(error.message);
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="bg-gray-50 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                <div className="bg-white p-8 rounded-lg shadow-md">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Start a New Campaign</h1>
                    
                    {error && <div className="text-red-500 text-center mb-4">{error}</div>}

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
                        <div>
                            <label htmlFor="image" className="block text-sm font-medium text-gray-700">Image URL</label>
                            <input type="text" id="image" value={image} onChange={e => setImage(e.target.value)}
                                   className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                             <div>
                                <label htmlFor="goal" className="block text-sm font-medium text-gray-700">Goal Amount (₹)</label>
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
                             <button type="submit" disabled={loading} className="bg-teal-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-600 disabled:bg-teal-300">{loading ? 'Submitting...' : 'Submit for Review'}</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default CreateCampaignPage;
