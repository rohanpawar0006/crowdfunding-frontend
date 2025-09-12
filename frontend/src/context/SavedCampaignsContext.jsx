import React, { createContext, useState, useContext } from 'react';

const SavedCampaignsContext = createContext();

export const useSavedCampaigns = () => useContext(SavedCampaignsContext);

export const SavedCampaignsProvider = ({ children }) => {
    const [savedCampaigns, setSavedCampaigns] = useState([]);

    const addSavedCampaign = (campaign) => {
        setSavedCampaigns(prev => [...prev, campaign]);
    };

    const removeSavedCampaign = (campaignId) => {
        setSavedCampaigns(prev => prev.filter(c => c.campaign_id !== campaignId));
    };

    const isCampaignSaved = (campaignId) => {
        return savedCampaigns.some(c => c.campaign_id === campaignId);
    };

    return (
        <SavedCampaignsContext.Provider value={{ savedCampaigns, addSavedCampaign, removeSavedCampaign, isCampaignSaved }}>
            {children}
        </SavedCampaignsContext.Provider>
    );
};