import { useState, useEffect, useCallback } from 'react';
import { Workshop, AppState } from '../data/models/Entities';
import { workshopRepository } from '../data/repositories/WorkshopRepository';

export function useWorkshopViewModel() {
  const [workshopState, setWorkshopState] = useState<AppState<Workshop[]>>({
    data: [],
    loading: true,
    error: null,
  });

  const fetchWorkshops = useCallback(async () => {
    setWorkshopState(prev => ({ ...prev, loading: true }));
    try {
      const data = await workshopRepository.getWorkshops();
      setWorkshopState({ data, loading: false, error: null });
    } catch (err) {
      setWorkshopState({ data: [], loading: false, error: 'Failed to fetch workshops' });
    }
  }, []);

  useEffect(() => {
    fetchWorkshops();
  }, [fetchWorkshops]);

  return {
    workshopState,
    refresh: fetchWorkshops
  };
}
