import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  deleteDoc, 
  doc,
  serverTimestamp 
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firebase';

export interface Registration {
  id?: string;
  userId: string;
  itemId: string;
  itemType: 'event' | 'workshop';
  itemName: string;
  timestamp: any;
}

export class RegistrationRepository {
  private collectionName = 'registrations';

  async create(registration: Omit<Registration, 'id' | 'timestamp'>) {
    try {
      const docRef = await addDoc(collection(db, this.collectionName), {
        ...registration,
        timestamp: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, this.collectionName);
    }
  }

  async getUserRegistrations(userId: string) {
    try {
      const q = query(collection(db, this.collectionName), where('userId', '==', userId));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Registration));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, this.collectionName);
    }
  }

  async delete(id: string) {
    try {
      await deleteDoc(doc(db, this.collectionName, id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${this.collectionName}/${id}`);
    }
  }
}

export const registrationRepository = new RegistrationRepository();
