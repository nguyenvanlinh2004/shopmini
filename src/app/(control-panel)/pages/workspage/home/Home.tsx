import React from "react";
import Silde from "./components/Silde";
import NewProducts from "../../../../../components/CartProducts";
import { Typography } from "@mui/material";
import Tao from "../../../../../assets/images/products/tao-do-my-loai-1kg.png";
import nho from "../../../../../assets/images/products/nho_do_peru__4__406b1c3aaaa94dfba405c90399a735ac.jpg";
import mangcut from "../../../../../assets/images/products/thanhlong.jpg";

const products = [
  { id: 1, name: "Táo", price: 20000, image: Tao },
  { id: 2, name: "Nho", price: 15000, image: nho },
  { id: 3, name: "Thanh long", price: 15000, image: mangcut },
];
const handleAddToCart = (product: any, quantity: number) => {
  console.log("Thêm vào giỏ:", product, "Số lượng:", quantity);
};
const Home = () => {
  return (
    <div className="w-full">
      <Silde />
      <div className="lg:px-40">
        <Typography
          fontSize={30}
          fontWeight={550}
          sx={{ color: "green", mb: 4 }}
        >
          Sản phẩm mới
        </Typography>
        <NewProducts products={products} onAddToCart={handleAddToCart} />
      </div>
    </div>
  );
};

export default Home;
