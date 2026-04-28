import { useState, useEffect } from 'react';
import { postRepository } from '../data/repositories/PostRepository';
import { Post } from '../data/entities';
import { useAuth } from '../context/AuthContext';

export function useCommunityViewModel() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const data = await postRepository.getPosts();
      setPosts(data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async (imageUrl: string, caption: string, location?: string) => {
    if (!user) return;
    setIsSubmitting(true);
    try {
      await postRepository.createPost({
        userId: user.uid,
        userName: user.displayName || 'Anonymous Patron',
        userAvatar: user.photoURL || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800',
        imageUrl,
        caption,
        location
      });
      await fetchPosts();
    } catch (error) {
      console.error('Failed to create post:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    posts,
    loading,
    isSubmitting,
    createPost,
    refreshPosts: fetchPosts
  };
}
