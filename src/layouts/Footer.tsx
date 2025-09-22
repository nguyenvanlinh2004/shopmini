import { Box, Button, Typography } from "@mui/material";
import { FaFacebookF, FaTiktok, FaYoutube } from "react-icons/fa";
import { useThemeMediaQuery } from "../hooks";
import logo from "../assets/images/logo.jpg";

const Footer = () => {
  const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <footer>
      <div className="flex flex-col bg-gray-200 px-5 xl:px-20 lg:px-10 xl:pt-10 lg:pt-30">
        <div className="grid grid-cols-1 md:grid-cols-5">
          {/* Logo + mô tả */}
          <div className="flex flex-col gap-y-2 pb-4 border-b-1 border-[#433753] md:col-span-2">
            <img
              className="w-48 h-auto py-4 bg-gray-200"
              src={logo}
              alt="Logo"
            />
            <Typography className="text-black" sx={{ fontSize: "1.125rem" }}>
              Nền tảng mua sắm trái cây & thực phẩm sạch
            </Typography>
            <div className="flex items-center gap-x-4">
              <FaFacebookF className="text-black text-[1.2rem]" />
              <FaTiktok className="text-black text-[1.2rem]" />
              <FaYoutube className="text-black text-[1.2rem]" />
            </div>
          </div>

          {/* Các cột nội dung */}
          <div className="flex md:flex-row flex-col pb-4 border-b-1 border-[#433753] md:col-span-3 justify-between">
            {/* Sản phẩm & Dịch vụ */}
            <div className="flex flex-col gap-y-2 py-4 md:gap-y-3">
              <Typography className="text-black" sx={{ fontSize: "1.125rem" }}>
                Sản phẩm & Dịch vụ
              </Typography>
              <Typography className="text-black">Hoa quả nhập khẩu</Typography>
              <Typography className="text-black">Đồ uống dinh dưỡng</Typography>
              <Typography className="text-black">Combo quà tặng</Typography>
              <Typography className="text-black">Thực phẩm sạch</Typography>
            </div>

            {/* Tài nguyên */}
            <div className="flex flex-col gap-y-2 md:gap-y-3 py-4">
              <Typography className="text-black" sx={{ fontSize: "1.125rem" }}>
                Tài nguyên
              </Typography>
              <Typography className="text-black">Blog ẩm thực</Typography>
              <Typography className="text-black">
                Mẹo bảo quản thực phẩm
              </Typography>
              <Typography className="text-black">Công thức nấu ăn</Typography>
              <Typography className="text-black">
                Chương trình khuyến mãi
              </Typography>
              <Typography className="text-black">
                Hoạt động cộng đồng
              </Typography>
            </div>

            {/* Chính sách */}
            <div className="flex flex-col gap-y-2 md:gap-y-3 py-4">
              <Typography className="text-black" sx={{ fontSize: "1.125rem" }}>
                Chính sách
              </Typography>
              <Typography className="text-black">
                Chính sách giao hàng
              </Typography>
              <Typography className="text-black">Chính sách đổi trả</Typography>
              <Typography className="text-black">
                Bảo mật & Điều khoản
              </Typography>
            </div>
          </div>
        </div>
        <div className="py-6">
          <Typography
            className="text-black font-semibold text-center"
            sx={{ fontSize: "16px" }}
          >
            &copy; {new Date().getFullYear()} FreshFruit – Nền tảng mua sắm trái
            cây
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
