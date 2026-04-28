import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firebaseUtils';
import { Art } from '../models/Entities';

export const artRepository = {
  async getArts(): Promise<Art[]> {
    if (!db) return [];
    try {
      const snap = await getDocs(collection(db, 'arts'));
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as Art));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'arts');
    }
  },

  async getArtById(id: string): Promise<Art | null> {
    if (!db) return null;
    try {
      const snap = await getDoc(doc(db, 'arts', id));
      return snap.exists() ? ({ id: snap.id, ...snap.data() } as Art) : null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `arts/${id}`);
    }
  },

  async incrementViewCount(id: string): Promise<void> {
    // Stub
  }
};
