//import express
const express=require("express");
//tao router
const router=express.Router();
//import du lieu
const products =require("../storage");

//Trang chinh
router.get("/", (req, res) => {
  res.send("Hello World!");
});

//lay ds sp
router.get("/products", (req, res) => {
  res.json(products);
});

//lay sp theo id
router.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);
  res.json(product);
});

module.exports=router;


