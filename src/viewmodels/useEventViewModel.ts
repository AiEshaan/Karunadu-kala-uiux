import { useState, useEffect, useCallback } from 'react';
import { Event, AppState } from '../data/models/Entities';
import { eventRepository } from '../data/repositories/EventRepository';

export function useEventViewModel() {
  const [eventState, setEventState] = useState<AppState<Event[]>>({
    data: [],
    loading: true,
    error: null,
  });

  const fetchEvents = useCallback(async () => {
    setEventState(prev => ({ ...prev, loading: true }));
    try {
      const data = await eventRepository.getEvents();
      setEventState({ data, loading: false, error: null });
    } catch (err) {
      setEventState({ data: [], loading: false, error: 'Failed to fetch events' });
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  return {
    eventState,
    refresh: fetchEvents
  };
}
