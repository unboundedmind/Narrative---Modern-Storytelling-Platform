import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('blog.db');

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE
  );

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    excerpt TEXT,
    content TEXT NOT NULL,
    cover_image TEXT,
    category_id INTEGER,
    status TEXT DEFAULT 'draft',
    views INTEGER DEFAULT 0,
    reading_time INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories (id)
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER NOT NULL,
    author_name TEXT NOT NULL,
    author_email TEXT NOT NULL,
    content TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts (id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  -- Insert default categories if empty
  INSERT OR IGNORE INTO categories (name, slug) VALUES 
  ('Motivation', 'motivation'),
  ('Technology', 'technology'),
  ('Life Lessons', 'life-lessons'),
  ('History', 'history'),
  ('Fiction', 'fiction'),
  ('Spiritual', 'spiritual');

  -- Insert default settings
  INSERT OR IGNORE INTO settings (key, value) VALUES 
  ('site_name', 'Narrative'),
  ('primary_color', '#10b981'),
  ('accent_color', '#3b82f6'),
  ('heading_font', 'Inter'),
  ('body_font', 'Inter');
`);

export default db;
