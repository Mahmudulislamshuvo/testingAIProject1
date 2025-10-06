import React from 'react';
import { X, Heart, Share2, MapPin, Calendar } from 'lucide-react';

const TattooModal = ({ tattoo, onClose }) => {
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-gray-900 max-w-4xl w-full max-h-[90vh] overflow-auto relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/60 backdrop-blur-sm rounded-full hover:bg-black/80 transition-colors"
        >
          <X size={20} className="text-white" />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative">
            <img
              src={tattoo.imageUrl}
              alt={tattoo.title}
              className="w-full h-full object-cover min-h-[400px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-white mb-2">
                {tattoo.title}
              </h2>
              <p className="text-gray-300 mb-4">
                {tattoo.description}
              </p>
            </div>

            {/* Details */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center text-gray-300">
                <Calendar size={16} className="mr-3" />
                <span>Artist: {tattoo.artist}</span>
              </div>
              
              <div className="flex items-center text-gray-300">
                <MapPin size={16} className="mr-3" />
                <span>Style: {tattoo.style}</span>
              </div>
              
              <div className="flex items-center text-gray-300">
                <span className="px-3 py-1 bg-gray-800 rounded text-sm">
                  {tattoo.category}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors">
                  <Heart size={16} className="mr-2" />
                  {tattoo.likes}
                </button>
                
                <button className="flex items-center px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors">
                  <Share2 size={16} className="mr-2" />
                  Share
                </button>
              </div>

              <button className="px-6 py-3 bg-white text-black font-medium hover:bg-gray-200 transition-colors">
                BOOK SIMILAR
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TattooModal;