import React, { useState, useEffect } from 'react';
import { ChevronDown, Filter } from 'lucide-react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const FilterBar = ({ activeFilters, onFilterChange }) => {
  const [isStyleOpen, setIsStyleOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [filterCategories, setFilterCategories] = useState({
    styles: ['All Styles'],
    categories: ['All Categories']
  });

  // Load filter options from API
  useEffect(() => {
    const loadFilters = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/filters`);
        setFilterCategories(response.data);
      } catch (error) {
        console.error('Error loading filters:', error);
      }
    };
    
    loadFilters();
  }, []);

  const handleFilterClick = (type, value) => {
    onFilterChange(type, value);
    if (type === 'style') setIsStyleOpen(false);
    if (type === 'category') setIsCategoryOpen(false);
  };

  return (
    <div className="sticky top-20 z-40 bg-black/95 backdrop-blur-sm border-b border-gray-800 py-4">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center">
            <Filter className="mr-2" size={20} />
            FILTER PORTFOLIO
          </h2>
          <div className="text-sm text-gray-400">
            Tap categories to sort artwork
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          {/* Style Filter */}
          <div className="relative">
            <button
              onClick={() => setIsStyleOpen(!isStyleOpen)}
              className="flex items-center px-4 py-2 bg-gray-900 text-white border border-gray-700 hover:border-gray-500 transition-colors"
            >
              Style: {activeFilters.style}
              <ChevronDown className="ml-2" size={16} />
            </button>
            
            {isStyleOpen && (
              <div className="absolute top-full left-0 mt-1 bg-gray-900 border border-gray-700 min-w-48 max-h-60 overflow-y-auto z-50">
                {filterCategories.styles.map((style) => (
                  <button
                    key={style}
                    onClick={() => handleFilterClick('style', style)}
                    className={`block w-full text-left px-4 py-2 hover:bg-gray-800 transition-colors ${
                      activeFilters.style === style ? 'bg-gray-800 text-white' : 'text-gray-300'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Category Filter */}
          <div className="relative">
            <button
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              className="flex items-center px-4 py-2 bg-gray-900 text-white border border-gray-700 hover:border-gray-500 transition-colors"
            >
              Category: {activeFilters.category}
              <ChevronDown className="ml-2" size={16} />
            </button>
            
            {isCategoryOpen && (
              <div className="absolute top-full left-0 mt-1 bg-gray-900 border border-gray-700 min-w-48 max-h-60 overflow-y-auto z-50">
                {filterCategories.categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleFilterClick('category', category)}
                    className={`block w-full text-left px-4 py-2 hover:bg-gray-800 transition-colors ${
                      activeFilters.category === category ? 'bg-gray-800 text-white' : 'text-gray-300'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clear Filters */}
          {(activeFilters.style !== 'All Styles' || activeFilters.category !== 'All Categories') && (
            <button
              onClick={() => onFilterChange('clear')}
              className="px-4 py-2 text-gray-400 hover:text-white transition-colors border border-gray-700 hover:border-gray-500"
            >
              Clear All
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;