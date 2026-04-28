import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firebaseUtils';
import { Artist } from '../models/Entities';

export const artistRepository = {
  async getArtists(): Promise<Artist[]> {
    if (!db) return [];
    try {
      const snap = await getDocs(collection(db, 'artists'));
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as Artist));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'artists');
    }
  },

  async getArtistById(id: string): Promise<Artist | null> {
    if (!db) return null;
    try {
      const snap = await getDoc(doc(db, 'artists', id));
      return snap.exists() ? ({ id: snap.id, ...snap.data() } as Artist) : null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `artists/${id}`);
    }
  }
};
