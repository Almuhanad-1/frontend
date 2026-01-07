import { useQuery } from '@tanstack/react-query';
import { api } from '../api';
import type { Post, PostsResponse, PostsFilters } from '../types';

export function usePosts(filters?: PostsFilters) {
  return useQuery({
    queryKey: ['posts', filters],
    queryFn: () => api.get<PostsResponse>('/posts', filters),
  });
}

export function usePost(slug: string) {
  return useQuery({
    queryKey: ['post', slug],
    queryFn: () => api.get<Post>(`/posts/${slug}`),
    enabled: !!slug,
  });
}

export function useFeaturedPosts() {
  return useQuery({
    queryKey: ['posts', 'featured'],
    queryFn: () => api.get<{ data: Post[] }>('/posts/featured'),
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => api.get<{ data: string[] }>('/posts/categories'),
  });
}
