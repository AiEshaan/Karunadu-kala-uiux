import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { handleFirestoreError, OperationType } from '../lib/firebaseUtils';

export function useLikes(artId?: string) {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || !artId || !db) return;

    const checkLike = async () => {
      try {
        const q = query(
          collection(db, 'likes'), 
          where('userId', '==', user.uid), 
          where('artId', '==', artId)
        );
        const snap = await getDocs(q);
        setIsLiked(!snap.empty);
      } catch (err) {
        console.error('Error checking like status:', err);
      }
    };

    checkLike();
  }, [user, artId]);

  const toggleLike = async () => {
    if (!user || !artId || !db || loading) return;
    setLoading(true);

    try {
      if (isLiked) {
        // Find the like doc and delete it
        const q = query(
          collection(db, 'likes'), 
          where('userId', '==', user.uid), 
          where('artId', '==', artId)
        );
        const snap = await getDocs(q);
        const deletePromises = snap.docs.map(d => deleteDoc(doc(db, 'likes', d.id)));
        await Promise.all(deletePromises);
        setIsLiked(false);
      } else {
        // Add a new like doc
        await addDoc(collection(db, 'likes'), {
          userId: user.uid,
          artId,
          timestamp: serverTimestamp()
        });
        setIsLiked(true);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'likes');
    } finally {
      setLoading(false);
    }
  };

  return { isLiked, toggleLike, loading };
}
