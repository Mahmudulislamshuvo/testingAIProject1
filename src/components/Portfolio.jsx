import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import TattooCard from './TattooCard';
import FilterBar from './FilterBar';
import TattooModal from './TattooModal';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const Portfolio = () => {
  const [tattoos, setTattoos] = useState([]);
  const [filteredTattoos, setFilteredTattoos] = useState([]);
  const [activeFilters, setActiveFilters] = useState({
    style: 'All Styles',
    category: 'All Categories'
  });
  const [selectedTattoo, setSelectedTattoo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Load tattoos from API
  const loadTattoos = useCallback(async (pageNum = 1, isNewFilter = false) => {
    if (loading || (!hasMore && !isNewFilter)) return;

    setLoading(true);
    
    try {
      const params = {
        page: pageNum,
        limit: 12
      };
      
      if (activeFilters.style !== 'All Styles') {
        params.style = activeFilters.style;
      }
      
      if (activeFilters.category !== 'All Categories') {
        params.category = activeFilters.category;
      }
      
      const response = await axios.get(`${API_URL}/api/tattoos`, { params });
      const data = response.data;
      
      if (isNewFilter || pageNum === 1) {
        setTattoos(data.tattoos);
      } else {
        setTattoos(prev => [...prev, ...data.tattoos]);
      }
      
      setHasMore(data.hasMore);
      setPage(pageNum + 1);
      
    } catch (error) {
      console.error('Error loading tattoos:', error);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, activeFilters, API_URL]);

  // Initial load
  useEffect(() => {
    loadTattoos(1, true);
  }, []);

  // When filters change, reload tattoos
  useEffect(() => {
    setPage(1);
    setHasMore(true);
    loadTattoos(1, true);
  }, [activeFilters]);

  // Set filtered tattoos (since filtering is now done on backend)
  useEffect(() => {
    setFilteredTattoos(tattoos);
  }, [tattoos]);

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop
        >= document.documentElement.offsetHeight - 1000
      ) {
        loadTattoos(page);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadTattoos, page]);

  const handleFilterChange = (type, value) => {
    if (type === 'clear') {
      setActiveFilters({
        style: 'All Styles',
        category: 'All Categories'
      });
    } else {
      setActiveFilters(prev => ({
        ...prev,
        [type]: value
      }));
    }
  };

  const openModal = (tattoo) => {
    setSelectedTattoo(tattoo);
  };

  const closeModal = () => {
    setSelectedTattoo(null);
  };

  return (
    <div className="min-h-screen bg-black pt-20">
      <FilterBar
        activeFilters={activeFilters}
        onFilterChange={handleFilterChange}
      />

      <div className="container mx-auto px-4 py-8">
        {/* Portfolio Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
          {filteredTattoos.map((tattoo) => (
            <TattooCard
              key={tattoo.id}
              tattoo={tattoo}
              onClick={openModal}
            />
          ))}
        </div>

        {/* Loading indicator */}
        {loading && (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          </div>
        )}

        {/* No more content */}
        {!hasMore && filteredTattoos.length > 0 && (
          <div className="text-center py-8 text-gray-400">
            You've reached the end of the portfolio
          </div>
        )}

        {/* No results */}
        {filteredTattoos.length === 0 && !loading && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-xl">No tattoos found with the current filters</p>
            <button
              onClick={() => handleFilterChange('clear')}
              className="mt-4 px-6 py-2 bg-white text-black font-medium hover:bg-gray-200 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedTattoo && (
        <TattooModal
          tattoo={selectedTattoo}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default Portfolio;