import { Button, Typography } from "@mui/material";
import React, { useState } from "react";

import { PiShoppingCart } from "react-icons/pi";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}


interface Props {
  products: Product[];
  onAddToCart?: (product: Product, quantity: number) => void;
}

const CartProduct: React.FC<Props> = ({ products, onAddToCart }) => {
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  const handleQuantityChange = (id: number, value: number) => {
    if (value < 1) return;
    setQuantities((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="lg:px-10 lg:py-10 sm:p-5 sm:mb-5">
        <div className="grid lg:grid-cols-3 sm:grid-cols-1 gap-8 ">
        {products.map((p) => {
          const quantity = quantities[p.id] || 1;

          return (
            <div
              key={p.id}
              className="col-span-1 border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition p-4 flex flex-col"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-auto object-contain mb-4"
              />

              <div className="text-center mb-3">
                <Typography fontWeight={600}>{p.name}</Typography>
                <Typography color="text.secondary">
                  {p.price.toLocaleString()} đ
                </Typography>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleQuantityChange(p.id, quantity - 1)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) =>
                      handleQuantityChange(p.id, parseInt(e.target.value) || 1)
                    }
                    className="w-16 h-9 text-center border rounded"
                  />
                  <button
                    onClick={() => handleQuantityChange(p.id, quantity + 1)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
                <Button
                  sx={{
                    background: "#3b82f6",
                    borderRadius: "999px",
                    textTransform: "none",
                    color: "white",
                    minWidth: "40px",
                    minHeight: "40px",
                    "&:hover": {
                      background: "#2563eb",
                    },
                  }}
                  onClick={() => onAddToCart?.(p, quantity)}
                >
                  <PiShoppingCart />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CartProduct;
