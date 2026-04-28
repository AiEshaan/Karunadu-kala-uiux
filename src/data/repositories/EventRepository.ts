import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firebaseUtils';
import { Event } from '../models/Entities';

export const eventRepository = {
  async getEvents(): Promise<Event[]> {
    if (!db) return [];
    try {
      const snap = await getDocs(collection(db, 'events'));
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as Event));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'events');
    }
  }
};
