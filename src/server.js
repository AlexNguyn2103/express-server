//cbi server
const express = require("express"); //lay hop cong cu express vao ct
const app = express(); //tao ung dung web,luu vao bien app(ex->ex()->app)
const port = 3000; //khai bao bien port(khai bao cong)

//tao ds sp
let products = [
  {
    id: 1,
    name: "Product 1",
    price: 10,
  },
  {
    id: 2,
    name: "Product 2",
    price: 20,
  },
    {
    id: 3,
    name: "Product 3",
    price: 30,
  },

];
//truy cap /->tra ve hello world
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
  const product =products.find(
    (item)=>item.id === id
  );
  res.json(product);
})

//mo server va cho doi
app.listen(port, () => {
  console.log(`Server chay o: http://localhost:${port}`);
});
