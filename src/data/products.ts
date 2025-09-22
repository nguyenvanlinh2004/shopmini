import Tao from "../assets/images/products/tao-do-my-loai-1kg.png";
import Nho from "../assets/images/products/nho_do_peru__4__406b1c3aaaa94dfba405c90399a735ac.jpg";
import ThanhLong from "../assets/images/products/thanhlong.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  { id: 1, name: "Táo", price: 20000, image: Tao },
  { id: 2, name: "Nho", price: 15000, image: Nho },
  { id: 3, name: "Thanh long", price: 15000, image: ThanhLong },
  { id: 4, name: "Thanh long", price: 15000, image: ThanhLong },
  { id: 5, name: "Thanh long", price: 15000, image: ThanhLong },
  { id: 6, name: "Thanh long", price: 15000, image: ThanhLong },
];
