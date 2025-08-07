const db = require('../config/db');

module.exports = {
  async getAll() {
    const [rows] = await db.query("SELECT * FROM categories");
    return rows;
  },
  async create(name) {
    await db.query("INSERT INTO categories (name) VALUES (?)", [name]);
  },
  async update(id, name) {
    await db.query("UPDATE categories SET name = ? WHERE id = ?", [name, id]);
  },
  async delete(id) {
    await db.query("DELETE FROM categories WHERE id = ?", [id]);
  },
  async getById(id) {
    const [rows] = await db.query("SELECT * FROM categories WHERE id = ?", [id]);
    return rows[0];
  }
};
