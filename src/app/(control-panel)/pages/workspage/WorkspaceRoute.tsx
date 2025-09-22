import { lazy } from "react";
import Detail from "./shop/ShopDetail";

const Shop = lazy(() => import("./shop/ShopList"));

const WorkspaceRoute = {
  path: "workspace",
  children: [
    {
      path: "shop",
      element: <Shop />,
    },
    {
      path: "shop/:id",
      element: <Detail />,
    },
  ],
};

export default WorkspaceRoute;
