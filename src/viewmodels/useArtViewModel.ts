import { useState, useEffect, useCallback } from 'react';
import { Art, AppState } from '../data/models/Entities';
import { artRepository } from '../data/repositories/ArtRepository';

export function useArtViewModel() {
  const [artState, setArtState] = useState<AppState<Art[]>>({
    data: [],
    loading: true,
    error: null,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Traditions');

  const fetchArts = useCallback(async (query: string = '', category: string = 'All Traditions') => {
    setArtState(prev => ({ ...prev, loading: true }));
    try {
      let data = await artRepository.getArts();
      
      // Filter by search query
      if (query) {
        data = data.filter(a => 
          (a.name?.toLowerCase().includes(query.toLowerCase()) || a.title?.toLowerCase().includes(query.toLowerCase())) || 
          a.description.toLowerCase().includes(query.toLowerCase())
        );
      }
      
      // Filter by category
      if (category !== 'All Traditions') {
        data = data.filter(a => a.category === category);
      }

      setArtState({ data, loading: false, error: null });
    } catch (err) {
      setArtState({ data: [], loading: false, error: 'Failed to fetch arts' });
    }
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    fetchArts(query, selectedCategory);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    fetchArts(searchQuery, category);
  };

  useEffect(() => {
    fetchArts();
  }, [fetchArts]);

  return {
    artState,
    searchQuery,
    selectedCategory,
    handleSearch,
    handleCategorySelect,
    refresh: () => fetchArts(searchQuery, selectedCategory)
  };
}
