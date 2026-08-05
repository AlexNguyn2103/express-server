//Trang chinh
app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.get("/oke", (req, res) => {
  res.send("oke");
});
app.get("/products", (req, res) => {
  res.json(products);
});
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);
  res.json(product);
});

//Mở server và đợi
app.listen(port, () => {
  console.log(`Server chay o: http://localhost:${port}`);
});
