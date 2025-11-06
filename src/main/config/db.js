/* eslint-disable prettier/prettier */
import Database from 'better-sqlite3'
import { hashPassword } from '../../../utils/password-config'

function initializeDatabase() {
  const db = new Database('hotel.db')
  db.pragma('foreign_keys = ON')
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      password TEXT NOT NULL,
      type TEXT CHECK(type IN ('user', 'admin')) DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price INTEGER NOT NULL,
      image BLOB,
      quantity INTEGER NOT NULL DEFAULT 0,
      status BOOLEAN NOT NULL DEFAULT TRUE,
      category_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      total_amount INTEGER NOT NULL,
      total_tendered INTEGER NOT NULL,
      order_number TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'paid',
      items TEXT,
      agent TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      contact TEXT,
      information TEXT,
      img TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
    CREATE INDEX IF NOT EXISTS idx_categories_name ON categories(name);
    CREATE INDEX IF NOT EXISTS idx_products_id ON products(id);
  `)

  const rowCount = db.prepare('SELECT COUNT(*) AS count FROM settings').get().count
  if (rowCount === 0) {
    db.prepare(`
      INSERT INTO settings (name, email, contact, information, img)
      VALUES (@name, @email, @contact, @information, @img)
    `).run({
      name: 'AltBit',
      email: 'pwatiosolomon@gmail.com',
      contact: '0592514482',
      information: 'Welcome to our POS system!',
      img: null
    })

    /////////////////
    const rowCountUser = db.prepare('SELECT COUNT(*) AS count FROM users').get().count
    if (rowCountUser === 0) {
      db.prepare(`
      INSERT INTO users (username, name, password, type)
      VALUES (@username, @name, @password, @type)
    `).run({
        username: 'altbit',
        name: 'pwatio solomon',
        password: hashPassword("altbit"),
        type: 'admin'
      })
    }
  }

  return db
}

export { initializeDatabase }
