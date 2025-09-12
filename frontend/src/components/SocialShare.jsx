import React from 'react';
import { FaTwitter, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const SocialShare = ({ url, title }) => {
    const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} ${url}`)}`;

    return (
        <div className="flex items-center space-x-4">
            <p className="font-semibold">Share:</p>
            <a href={twitterUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-400">
                <FaTwitter size={24} />
            </a>
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600">
                <FaFacebook size={24} />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-green-500">
                <FaWhatsapp size={24} />
            </a>
        </div>
    );
};

export default SocialShare;
