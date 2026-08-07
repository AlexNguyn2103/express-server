//Chuẩn bị server
const express = require("express");
//Tạo ứng dụng web
const app = express(); 
//import router
const router=require("./router")

// Cho phép đọc json
app.use(express.json());

//Áp dụng router
app.use(router);

//Khai báo cổng
const port =3000;

//Mở server và đợi
app.listen(port, () => {
  console.log(`Server chay o: http://localhost:${port}`);
});