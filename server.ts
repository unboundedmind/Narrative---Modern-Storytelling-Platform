import express from "express";
import { createServer as createViteServer } from "vite";
import db from "./database.ts";
import path from "path";

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // --- API Routes ---

  // Posts
  app.get("/api/posts", (req, res) => {
    const { status, category } = req.query;
    let query = "SELECT p.*, c.name as category_name FROM posts p LEFT JOIN categories c ON p.category_id = c.id";
    const params = [];

    if (status || category) {
      query += " WHERE";
      if (status) {
        query += " p.status = ?";
        params.push(status);
      }
      if (category) {
        if (status) query += " AND";
        query += " c.slug = ?";
        params.push(category);
      }
    }
    query += " ORDER BY p.created_at DESC";
    
    const posts = db.prepare(query).all(...params);
    res.json(posts);
  });

  app.get("/api/posts/:slug", (req, res) => {
    const post = db.prepare("SELECT p.*, c.name as category_name FROM posts p LEFT JOIN categories c ON p.category_id = c.id WHERE p.slug = ?").get(req.params.slug);
    if (post) {
      // Increment views
      db.prepare("UPDATE posts SET views = views + 1 WHERE id = ?").run(post.id);
      res.json(post);
    } else {
      res.status(404).json({ error: "Post not found" });
    }
  });

  app.post("/api/posts", (req, res) => {
    const { title, slug, excerpt, content, cover_image, category_id, status, reading_time } = req.body;
    try {
      const result = db.prepare(
        "INSERT INTO posts (title, slug, excerpt, content, cover_image, category_id, status, reading_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
      ).run(title, slug, excerpt, content, cover_image, category_id, status || 'draft', reading_time);
      res.json({ id: result.lastInsertRowid });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put("/api/posts/:id", (req, res) => {
    const { title, slug, excerpt, content, cover_image, category_id, status, reading_time } = req.body;
    try {
      db.prepare(
        "UPDATE posts SET title = ?, slug = ?, excerpt = ?, content = ?, cover_image = ?, category_id = ?, status = ?, reading_time = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).run(title, slug, excerpt, content, cover_image, category_id, status, reading_time, req.params.id);
      res.json({ success: true });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.delete("/api/posts/:id", (req, res) => {
    db.prepare("DELETE FROM posts WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Categories
  app.get("/api/categories", (req, res) => {
    const categories = db.prepare("SELECT * FROM categories").all();
    res.json(categories);
  });

  // Settings
  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings").all();
    const settingsObj = settings.reduce((acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    res.json(settingsObj);
  });

  app.post("/api/settings", (req, res) => {
    const updates = req.body;
    const stmt = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");
    const transaction = db.transaction((data) => {
      for (const [key, value] of Object.entries(data)) {
        stmt.run(key, value);
      }
    });
    transaction(updates);
    res.json({ success: true });
  });

  // Analytics
  app.get("/api/analytics", (req, res) => {
    const totalStories = db.prepare("SELECT COUNT(*) as count FROM posts").get().count;
    const totalViews = db.prepare("SELECT SUM(views) as count FROM posts").get().count || 0;
    const totalComments = db.prepare("SELECT COUNT(*) as count FROM comments").get().count;
    const recentViews = db.prepare("SELECT title, views FROM posts ORDER BY views DESC LIMIT 5").all();
    
    res.json({
      totalStories,
      totalViews,
      totalComments,
      recentViews
    });
  });

  // Seed some initial data if empty
  const postCount = db.prepare("SELECT COUNT(*) as count FROM posts").get().count;
  if (postCount === 0) {
    db.prepare(`
      INSERT INTO posts (title, slug, excerpt, content, cover_image, category_id, status, reading_time) VALUES 
      ('The Art of Mindful Storytelling', 'art-of-mindful-storytelling', 'Discover how being present can transform your writing and connect you more deeply with your readers.', 'Storytelling is more than just arranging words on a page. It is an act of empathy, a bridge between souls. In this post, we explore the techniques of mindful writing...', 'https://picsum.photos/seed/writing/1200/800', 1, 'published', 5),
      ('Future of AI in Creative Publishing', 'future-of-ai-publishing', 'Will machines ever truly capture the human spirit in literature? Exploring the intersection of tech and creativity.', 'As large language models become more sophisticated, the line between human and machine-generated content blurs. But there is one thing AI lacks: lived experience.', 'https://picsum.photos/seed/tech/1200/800', 2, 'published', 8),
      ('Lessons from the Silk Road', 'lessons-silk-road', 'What ancient trade routes can teach us about modern connectivity and cultural exchange.', 'The Silk Road was not just a path for silk and spices; it was a highway for ideas, religions, and stories that shaped civilizations.', 'https://picsum.photos/seed/history/1200/800', 4, 'published', 12)
    `).run();
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files from dist
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
