// API Response Types
export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image_url: string | null;
  category: Category;
  author: Author;
  tags: Tag[];
  published_at: string;
  read_time: number;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string[];
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

export interface Author {
  id: number;
  name: string;
  bio?: string;
  avatar_url?: string;
  social_links?: Record<string, string>;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
}

export interface BlogSection {
  id: number;
  post_id: number;
  title: string;
  content: string;
  order: number;
}

export interface BlogDownload {
  id: number;
  post_id?: number;
  title: string;
  description?: string;
  files: string[];
  file_urls: string[];
  image_url?: string;
  welcome_message?: string;
  download_count: number;
  unique_downloaders_count: number;
  is_active: boolean;
}

export interface PostsResponse {
  data: Post[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface PostsFilters {
  category?: string;
  tag?: string;
  featured?: boolean;
  page?: number;
  per_page?: number;
}
