export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  category_id: number;
  category_name?: string;
  status: 'draft' | 'published';
  views: number;
  reading_time: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Settings {
  site_name: string;
  primary_color: string;
  accent_color: string;
  heading_font: string;
  body_font: string;
}

export interface Analytics {
  totalStories: number;
  totalViews: number;
  totalComments: number;
  recentViews: { title: string; views: number }[];
}

export interface Comment {
  id: number;
  post_id: number;
  author_name: string;
  author_email: string;
  content: string;
  status: 'pending' | 'approved';
  created_at: string;
}
