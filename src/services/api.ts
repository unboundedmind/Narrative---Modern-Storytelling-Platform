import { Post, Category, Settings, Analytics, Comment } from '../types';

const API_BASE = '/api';

export const api = {
  posts: {
    getAll: async (params?: { status?: string; category?: string }): Promise<Post[]> => {
      const searchParams = new URLSearchParams(params as any);
      const res = await fetch(`${API_BASE}/posts?${searchParams}`);
      return res.json();
    },
    getBySlug: async (slug: string): Promise<Post> => {
      const res = await fetch(`${API_BASE}/posts/${slug}`);
      if (!res.ok) throw new Error('Post not found');
      return res.json();
    },
    create: async (post: Partial<Post>): Promise<{ id: number }> => {
      const res = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
      return res.json();
    },
    update: async (id: number, post: Partial<Post>): Promise<void> => {
      await fetch(`${API_BASE}/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
    },
    delete: async (id: number): Promise<void> => {
      await fetch(`${API_BASE}/posts/${id}`, { method: 'DELETE' });
    },
  },
  comments: {
    getByPostId: async (postId: number): Promise<Comment[]> => {
      const res = await fetch(`${API_BASE}/comments/${postId}`);
      return res.json();
    },
    create: async (comment: Partial<Comment>): Promise<void> => {
      await fetch(`${API_BASE}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(comment),
      });
    },
    delete: async (id: number): Promise<void> => {
      await fetch(`${API_BASE}/comments/${id}`, { method: 'DELETE' });
    },
  },
  categories: {
    getAll: async (): Promise<Category[]> => {
      const res = await fetch(`${API_BASE}/categories`);
      return res.json();
    },
  },
  settings: {
    get: async (): Promise<Settings> => {
      const res = await fetch(`${API_BASE}/settings`);
      return res.json();
    },
    update: async (settings: Partial<Settings>): Promise<void> => {
      await fetch(`${API_BASE}/settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
    },
  },
  analytics: {
    get: async (): Promise<Analytics> => {
      const res = await fetch(`${API_BASE}/analytics`);
      return res.json();
    },
  },
};
