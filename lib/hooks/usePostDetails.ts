import { useQuery } from '@tanstack/react-query';
import { api } from '../api';
import type { BlogSection, BlogDownload } from '../types';

export function usePostSections(slug: string) {
  return useQuery({
    queryKey: ['post', slug, 'sections'],
    queryFn: () => api.get<{ data: BlogSection[] }>(`/posts/${slug}/sections`),
    enabled: !!slug,
  });
}

export function usePostDownloads(slug: string) {
  return useQuery({
    queryKey: ['post', slug, 'downloads'],
    queryFn: () => api.get<{ data: BlogDownload[] }>(`/posts/${slug}/downloads`),
    enabled: !!slug,
  });
}
