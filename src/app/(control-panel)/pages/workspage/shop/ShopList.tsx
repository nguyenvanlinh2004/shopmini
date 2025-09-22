import React, { useState } from "react";
import { products } from "../../../../../data/products";
import CartProduct from "../../../../../components/CartProducts";
import bg from "../../../../../assets/images/shop.jpg";
import { Typography, type SelectChangeEvent } from "@mui/material";
import { Select, MenuItem, FormControl, InputLabel } from "@mui/material";

const List = () => {
  const handleAddToCart = (product: any, quantity: number) => {
    console.log("Thêm vào giỏ:", product, "Số lượng:", quantity);
  };
  const [value, setValue] = useState("newest");

  const handleChange = (event: SelectChangeEvent<{ value: unknown }>) => {
    setValue(event.target.value as string);
  };
  return (
    <div>
      <div className="relative w-full h-64">
        <img
          src={bg}
          alt="img"
          className="w-full h-full object-cover rounded"
        />
        <Typography
          fontSize={30}
          fontWeight={550}
          className="absolute inset-0 flex items-center justify-center text-emerald-500 drop-shadow-lg"
        >
          Shop
        </Typography>
      </div>
      <div className="border-b-1 border-cyan-100">
        <div className="flex py-8 justify-between items-center">
          <div className="">
            <Typography>Hiển thị ?-? trong ? sản phẩm</Typography>
          </div>
          <div className="">
            <FormControl size="small">
              <Select
                labelId="sort-label"
                value={value}
                onChange={handleChange}
              >
                <MenuItem value="newest">Mới nhất</MenuItem>
                <MenuItem value="oldest">Cũ nhất</MenuItem>
                <MenuItem value="priceAsc">Giá tăng dần</MenuItem>
                <MenuItem value="priceDesc">Giá giảm dần</MenuItem>
              </Select>
            </FormControl>
          </div>
        </div>
      </div>
      <CartProduct products={products} onAddToCart={handleAddToCart} />
    </div>
  );
};

export default List;
