const pool = require('../config/database');

class Product {
  // Get all products
  static async getAll() {
    try {
      const result = await pool.query('SELECT * FROM products ORDER BY product_id');
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  // Get product by ID
  static async getById(productId) {
    try {
      const result = await pool.query('SELECT * FROM products WHERE product_id = $1', [productId]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Create new product
  static async create(productData) {
    const { product_name, price } = productData;
    try {
      const result = await pool.query(
        'INSERT INTO products (product_name, price) VALUES ($1, $2) RETURNING *',
        [product_name, price]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Update product
  static async update(productId, productData) {
    const { product_name, price } = productData;
    try {
      const result = await pool.query(
        'UPDATE products SET product_name = $1, price = $2 WHERE product_id = $3 RETURNING *',
        [product_name, price, productId]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Delete product
  static async delete(productId) {
    try {
      const result = await pool.query(
        'DELETE FROM products WHERE product_id = $1 RETURNING *',
        [productId]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Product;