//Chuẩn bị server
const express = require("express"); //lay hop cong cu express vao ct
//Tạo ứng dụng web
const app = express(); //tao ung dung web,luu vao bien app(ex->ex()->app)
//Khai báo cổng
const port = 3000; //khai bao bien port(khai bao cong)
//import router

const router=require("./router")
// cho phep doc json
app.use(express.json());
//dung router
app.use(router);

//Mở server và đợi
app.listen(port, () => {
  console.log(`Server chay o: http://localhost:${port}`);
});