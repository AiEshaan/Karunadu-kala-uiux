import { 
  collection, 
  getDocs, 
  addDoc, 
  query, 
  orderBy, 
  limit, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firebaseUtils';
import { Post } from '../entities';

export const postRepository = {
  async getPosts(postsLimit = 20): Promise<Post[]> {
    if (!db) return [];
    try {
      const q = query(
        collection(db, 'posts'), 
        orderBy('timestamp', 'desc'), 
        limit(postsLimit)
      );
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as Post));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'posts');
    }
  },

  async createPost(post: Omit<Post, 'id' | 'timestamp'>): Promise<string> {
    if (!db) throw new Error('Database not initialized');
    try {
      const docRef = await addDoc(collection(db, 'posts'), {
        ...post,
        timestamp: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'posts');
    }
  }
};
