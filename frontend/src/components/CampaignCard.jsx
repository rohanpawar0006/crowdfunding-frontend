import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, calculateDaysLeft } from '../utils/helpers';
import ProgressBar from './ProgressBar';

const CampaignCard = ({ campaign }) => {
  const daysLeft = calculateDaysLeft(campaign.deadline);
  return (
    <Link to={`/campaign/${campaign.campaign_id}`} className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <img src={campaign.image} alt={campaign.title} className="w-full h-48 object-cover" loading="lazy" />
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

export default memo(CampaignCard);
