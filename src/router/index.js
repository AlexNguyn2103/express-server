//Import express
const express = require("express");

//Tạo router
const router = express.Router();
//import service
const productservice = require("../service/product.service");

//Import dữ liệu
const products = require("../storage");

//Trang chủ
//Get/
router.get("/", (req, res) => {
  res.send("Hello World!");
});

//Lấy danh sách sản phẩm
//Get/products
router.get("/products", (req, res) => {
  const products = productservice.findMany();
  
  res.json(products);
});

//Lấy sản phẩm theo Id
//Get/products/:id
router.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = productservice.findById(id);

  res.json(product);
});

// module.exports = router;

//Thêm sản phẩm
router.post("/products", (req, res) => {
  const product = productservice.create(req.body);

  res.json(product);
});

// Cập nhật sản phẩm
router.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = productservice.update(id, req.body);

  res.json(product);
});

// Xóa sản phẩm
router.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const result = productservice.remove(id);

  res.json(products);
});

module.exports = router;
