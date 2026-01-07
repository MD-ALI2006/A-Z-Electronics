// backend/controllers/productController.js


import { db } from "../db.js"

export const getAllProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, data) => {
    if (err) return res.status(500).json(err)
    res.json(data)
  })
}

export const getProductById = (req, res) => {
  db.query("SELECT * FROM products WHERE id = ?", [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err)
    res.json(data[0])
  })
}
