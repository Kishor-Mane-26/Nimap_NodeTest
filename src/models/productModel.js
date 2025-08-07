const db = require('../config/db');

module.exports = {
  async getAllPaginated(page, pageSize) {
    const offset = (page - 1) * pageSize;
    const [rows] = await db.query(`
      SELECT p.id as ProductId, p.name as ProductName, c.name as CategoryName, c.id as CategoryId 
      FROM products p
      JOIN categories c ON p.category_id = c.id
      LIMIT ? OFFSET ?`, [pageSize, offset]);
    return rows;
  },
  async countAll() {
    const [rows] = await db.query("SELECT COUNT(*) as total FROM products");
    return rows[0].total;
  },
  async create(product) {
    await db.query("INSERT INTO products (name, category_id) VALUES (?, ?)", [product.name, product.category_id]);
  },
  async update(id, product) {
    await db.query("UPDATE products SET name = ?, category_id = ? WHERE id = ?", [product.name, product.category_id, id]);
  },
  async delete(id) {
    await db.query("DELETE FROM products WHERE id = ?", [id]);
  },
  async getById(id) {
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
    return rows[0];
  }
};

