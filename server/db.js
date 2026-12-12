import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';

const file = process.env.DATABASE_FILE || './data/codveda.db';
fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
export const db = new Database(file);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, category TEXT NOT NULL,
  price REAL NOT NULL CHECK(price >= 0), stock INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0),
  status TEXT NOT NULL DEFAULT 'active', created_by INTEGER, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(created_by) REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
`);

export function seed() {
  const count = db.prepare('SELECT COUNT(*) AS count FROM users').get().count;
  if (!count) {
    const hash = '$2b$10$9qS5e5QxvY8t3kV2k1cO4e3U5GZ5rC7O1eYwP7lD9kZ2V1pQ4k8mS';
    // This hash is replaced by auth.ensureDemoUser on first boot when needed.
    db.prepare('INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?)').run('Codveda Admin','admin@codveda.dev',hash,'admin');
  }
  const productCount = db.prepare('SELECT COUNT(*) AS count FROM products').get().count;
  if (!productCount) {
    const insert = db.prepare('INSERT INTO products (name,category,price,stock,status,created_by) VALUES (?,?,?,?,?,?)');
    const rows = [
      ['Aurora Keyboard','Hardware',129,84,'active',1],['Signal Pro Headset','Hardware',219,31,'active',1],
      ['Command Center License','Software',499,120,'active',1],['Onboarding Workshop','Services',780,8,'draft',1]
    ];
    const tx=db.transaction(()=>rows.forEach(row=>insert.run(...row))); tx();
  }
}
