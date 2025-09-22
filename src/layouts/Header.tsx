import React, { useState } from "react";
import { useThemeMediaQuery } from "../hooks";
import MenuIcon from "@mui/icons-material/Menu";
import { AppBar, Button, Drawer, Toolbar, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import logo from "../assets/images/logo.jpg";
import { AiOutlineShoppingCart } from "react-icons/ai";

const Header = () => {
  const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down("lg"));
  const [activeItem, setActiveItem] = React.useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigate = (item: any) => {
    setActiveItem(item?.title);
    navigate(item.url);
    setOpen(false);
  };
  return (
    <div className="w-full px-4 flex justify-between items-center border-b-1 border-gray-100 sticky top-0 bg-white z-50">
      <img
        onClick={() => navigate("/")}
        className="w-20 h-auto py-2 "
        src={logo}
        alt=""
      />

      <div>
        {isMobile ? (
          <>
            <MenuIcon onClick={() => setOpen(true)} />
            <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
              <div className="w-64 flex flex-col p-6">
                {[
                  {
                    title: "Home",
                    url: "/",
                  },
                  {
                    title: "Shop",
                    url: "/shop",
                  },
                ].map((item: any) => {
                  const isActive = activeItem === item.title;
                  return (
                    <Typography
                      key={item}
                      onClick={() => handleNavigate(item)}
                      sx={{
                        position: "relative",
                        padding: "1rem 0",
                        borderBottom: "1px solid #f3f4f6",
                        cursor: "pointer",
                        fontWeight: 500,
                        fontSize: "16px",
                        color: isActive ? "transparent" : "black",
                        backgroundImage: isActive
                          ? "linear-gradient(90deg, #3e65fe, #d23cff)"
                          : "none",
                        backgroundClip: isActive ? "text" : "none",
                        WebkitBackgroundClip: isActive ? "text" : "none",
                        textTransform: "none",
                        transition: "all 0.4s ease",
                        "&::after": {
                          content: '""',
                          position: "absolute",
                          left: 0,
                          bottom: "-2px",
                          width: 0,
                          height: "2px",
                          background:
                            "linear-gradient(90deg, #3e65fe, #d23cff)",
                          transition: "width 0.4s ease",
                        },
                        "&:hover": {
                          color: "transparent",
                          backgroundImage:
                            "linear-gradient(90deg, #3e65fe, #d23cff) !important",
                          backgroundClip: "text !important",
                          WebkitBackgroundClip: "text !important",
                        },
                        "&:hover::after": {
                          width: "100%",
                        },
                      }}
                    >
                      {item.title}
                    </Typography>
                  );
                })}
                <div className="py-8 w-full">
                  <Button
                    variant="contained"
                    onClick={() => navigate("/auth/login")}
                    sx={{
                      // background: "linear-gradient(to right, #3b82f6, #a855f7)",
                      borderRadius: "999px",
                      textTransform: "none",
                      color: "white",
                      width: "100%",
                      px: 3,
                      py: 1,
                    }}
                  >
                    <AiOutlineShoppingCart />
                  </Button>
                </div>
              </div>
            </Drawer>
          </>
        ) : (
          <div>
            <AppBar position="static" color="transparent" elevation={0}>
              <Toolbar sx={{ justifyContent: "center" }}>
                <div className="flex gap-x-4 items-center">
                  {[
                    {
                      title: "Home",
                      url: "/",
                    },
                    {
                      title: "Shop",
                      url: "/workspace/shop",
                    },
                  ].map((item: any) => {
                    const isActive = activeItem === item.title;
                    return (
                      <Typography
                        key={item.title}
                        onClick={() => handleNavigate(item)}
                        sx={{
                          position: "relative",
                          marginRight: "16px",
                          cursor: "pointer",
                          fontWeight: 500,
                          fontSize: "16px",
                          color: isActive ? "transparent" : "black",
                          backgroundImage: isActive
                            ? "linear-gradient(90deg, #3e65fe, #d23cff)"
                            : "none",
                          backgroundClip: isActive ? "text" : "none",
                          WebkitBackgroundClip: isActive ? "text" : "none",
                          textTransform: "none",
                          transition: "all 0.4s ease",
                          "&::after": {
                            content: '""',
                            position: "absolute",
                            left: 0,
                            bottom: "-2px",
                            width: 0,
                            height: "2px",
                            background:
                              "linear-gradient(90deg, #3e65fe, #d23cff)",
                            transition: "width 0.4s ease",
                          },
                          "&:hover": {
                            color: "transparent",
                            backgroundImage:
                              "linear-gradient(90deg, #3e65fe, #d23cff) !important",
                            backgroundClip: "text !important",
                            WebkitBackgroundClip: "text !important",
                          },
                          "&:hover::after": {
                            width: "100%",
                          },
                        }}
                      >
                        {item.title}
                      </Typography>
                    );
                  })}
                  <Button
                    variant="contained"
                    onClick={() => navigate("/auth/login")}
                    sx={{
                      // background: "linear-gradient(to right, #3b82f6, #a855f7)",
                      borderRadius: "999px",
                      textTransform: "none",
                      color: "white",
                      px: 3,
                      py: 1,
                      ml: 2,
                    }}
                  >
                    <AiOutlineShoppingCart />
                  </Button>
                </div>
              </Toolbar>
            </AppBar>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
