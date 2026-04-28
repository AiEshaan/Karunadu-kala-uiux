import { useState, useEffect, useCallback } from 'react';
import { Artist, AppState } from '../data/models/Entities';
import { artistRepository } from '../data/repositories/ArtistRepository';

export function useArtistViewModel() {
  const [artistState, setArtistState] = useState<AppState<Artist[]>>({
    data: [],
    loading: true,
    error: null,
  });

  const fetchArtists = useCallback(async () => {
    setArtistState(prev => ({ ...prev, loading: true }));
    try {
      const data = await artistRepository.getArtists();
      setArtistState({ data, loading: false, error: null });
    } catch (err) {
      setArtistState({ data: [], loading: false, error: 'Failed to fetch artists' });
    }
  }, []);

  useEffect(() => {
    fetchArtists();
  }, [fetchArtists]);

  return {
    artistState,
    refresh: fetchArtists
  };
}
