import { useState, useEffect, useCallback } from 'react';
import { Art, AppState } from '../data/models/Entities';
import { artRepository } from '../data/repositories/ArtRepository';

export function useArtDetailViewModel(id: string | undefined) {
  const [artState, setArtState] = useState<AppState<Art>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchArt = useCallback(async () => {
    if (!id) return;
    setArtState(prev => ({ ...prev, loading: true }));
    try {
      const data = await artRepository.getArtById(id);
      if (data) {
        setArtState({ data, loading: false, error: null });
        // Increment view count on view
        await artRepository.incrementViewCount(id);
      } else {
        setArtState({ data: null, loading: false, error: 'Art not found' });
      }
    } catch (err) {
      setArtState({ data: null, loading: false, error: 'Failed to fetch art details' });
    }
  }, [id]);

  useEffect(() => {
    fetchArt();
  }, [fetchArt]);

  return {
    artState,
    refresh: fetchArt
  };
}
