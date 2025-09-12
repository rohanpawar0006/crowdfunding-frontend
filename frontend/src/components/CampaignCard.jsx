import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, calculateDaysLeft } from '../utils/helpers';
import ProgressBar from './ProgressBar';
import { useSavedCampaigns } from '../context/SavedCampaignsContext';
import { HeartIcon } from '../assets/icons';

const CampaignCard = ({ campaign }) => {
  const daysLeft = calculateDaysLeft(campaign.deadline);
  const { savedCampaigns, addSavedCampaign, removeSavedCampaign, isCampaignSaved } = useSavedCampaigns();

  const handleSaveClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isCampaignSaved(campaign.campaign_id)) {
      removeSavedCampaign(campaign.campaign_id);
    } else {
      addSavedCampaign(campaign);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <Link to={`/campaign/${campaign.campaign_id}`} className="block">
        <img src={campaign.image} alt={campaign.title} className="w-full h-48 object-cover" loading="lazy" />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start">
          <span className="text-xs font-semibold text-teal-600 uppercase">{campaign.category}</span>
          <button onClick={handleSaveClick} className="text-gray-400 hover:text-red-500 focus:outline-none">
            <HeartIcon filled={isCampaignSaved(campaign.campaign_id)} />
          </button>
        </div>
        <Link to={`/campaign/${campaign.campaign_id}`} className="block flex-grow">
          <h3 className="text-lg font-bold text-gray-800 mt-1 mb-2">{campaign.title}</h3>
          <p className="text-sm text-gray-600 mb-4">by {campaign.created_by.name}</p>
        </Link>
        <div className="w-full mt-auto">
          <ProgressBar value={campaign.raised_amount} max={campaign.goal_amount} />
          <div className="flex justify-between items-center mt-3 text-gray-500 text-sm">
            <span>Goal: {formatCurrency(campaign.goal_amount)}</span>
            <span>{daysLeft} Days Left</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(CampaignCard);
