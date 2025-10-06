import React, { useState } from 'react';
import { Heart, Share2, Eye } from 'lucide-react';

const TattooCard = ({ tattoo, onClick }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: tattoo.title,
        text: tattoo.description,
        url: window.location.href
      });
    }
  };

  return (
    <div
      className="group cursor-pointer break-inside-avoid mb-4"
      onClick={() => onClick(tattoo)}
    >
      <div className="relative overflow-hidden bg-gray-900 hover:shadow-2xl transition-all duration-300">
        {!isLoaded && (
          <div className="absolute inset-0 bg-gray-800 animate-pulse flex items-center justify-center">
            <div className="text-gray-600">Loading...</div>
          </div>
        )}
        
        <img
          src={tattoo.imageUrl}
          alt={tattoo.title}
          className={`w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setIsLoaded(true)}
          loading="lazy"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Action buttons */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={handleLike}
              className="p-2 bg-black/60 backdrop-blur-sm rounded-full hover:bg-black/80 transition-colors"
            >
              <Heart
                size={20}
                className={`${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`}
              />
            </button>
            <button
              onClick={handleShare}
              className="p-2 bg-black/60 backdrop-blur-sm rounded-full hover:bg-black/80 transition-colors"
            >
              <Share2 size={20} className="text-white" />
            </button>
          </div>

          {/* Content */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white font-bold text-lg mb-1">
              {tattoo.title}
            </h3>
            <p className="text-gray-300 text-sm mb-2">
              {tattoo.description}
            </p>
            <div className="flex items-center justify-between text-xs">
              <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded text-white">
                {tattoo.style}
              </span>
              <div className="flex items-center text-gray-300">
                <Heart size={14} className="mr-1" />
                {tattoo.likes}
              </div>
            </div>
          </div>

          {/* View indicator */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-full">
              <Eye size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TattooCard;