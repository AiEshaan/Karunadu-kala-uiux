import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firebaseUtils';
import { Workshop } from '../models/Entities';

export const workshopRepository = {
  async getWorkshops(): Promise<Workshop[]> {
    if (!db) return [];
    try {
      const snap = await getDocs(collection(db, 'workshops'));
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as Workshop));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'workshops');
    }
  }
};
