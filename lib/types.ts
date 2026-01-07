// API Response Types
export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  featured_image: string | null;
  category: Category;
  author: Author;
  tags: Tag[];
  published_at: string;
  read_time: string | number;
  is_featured: boolean;
  sections: BlogSection[];
  downloads: BlogDownload[];
  seo?: {
    title: string;
    description: string;
    keywords: string[];
  };
  created_at?: string;
  updated_at?: string;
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
  links?: {
    first: string | null;
    last: string | null;
    next: string | null;
    prev: string | null;
  };
}

export interface PostsFilters {
  category?: string;
  tag?: string;
  featured?: boolean;
  page?: number;
  per_page?: number;
}
