const products = require("../storage/index");

//Tạo thêm sản phẩm
const create = (product) => {
  products.push(product);
  return product;
};

//Tìm sản phẩm theo id
const findById = (id) => {
  return products.find((item) => item.id === id);
};

//Hiển thị danh sách sản phẩm
const findMany = () => {
    return products;
};

//Xóa sản phẩm
const remove = (id) => {
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return false;
  }
  products.splice(index, 1);
  return true;
};
//Update
const update = (id, data) => {
  const product = products.find((item) => item.id === id);
  if (!product) {
    return null;
  }
  product.name = data.name;
  product.price = data.price;
  return product;
};

//Export
module.exports={
  create,
  findById,
  findMany,
  remove,
  update,
}

