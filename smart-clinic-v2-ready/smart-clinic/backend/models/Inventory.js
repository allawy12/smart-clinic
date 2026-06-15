/**
 * Smart Clinic — Inventory Model
 * backend/models/Inventory.js
 */
'use strict';
const db = require('../config/database');

class Inventory {
  static async all() {
    const [rows] = await db.query('SELECT * FROM inventory ORDER BY id');
    return rows;
  }
  static async lowStock() {
    const [rows] = await db.query('SELECT * FROM inventory WHERE quantity <= min_stock');
    return rows;
  }
  static async create(data) {
    const [r] = await db.query(
      `INSERT INTO inventory (name,unit,quantity,min_stock,price,supplier)
       VALUES (?,?,?,?,?,?)`,
      [data.name,data.unit,data.quantity,data.minStock,data.price,data.supplier]
    );
    return r.insertId;
  }
  static async addStock(id, qty) {
    await db.query('UPDATE inventory SET quantity=quantity+? WHERE id=?', [qty, id]);
  }
  static async update(id, data) {
    await db.query(
      `UPDATE inventory SET name=?,unit=?,quantity=?,min_stock=?,price=?,supplier=? WHERE id=?`,
      [data.name,data.unit,data.quantity,data.minStock,data.price,data.supplier,id]
    );
  }
}
module.exports = Inventory;
