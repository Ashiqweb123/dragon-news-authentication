import { createBrowserRouter } from "react-router";
import Home from "../Layouts/Home";
import HomePages from "../Component/pages/HomePages";
import CategoryNews from "../Component/pages/CategoryNews";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
    children: [
      {
        path: "/",
        Component: HomePages,
      },
      {
        path: "/category/:id",
        Component: CategoryNews,
        loader: () => fetch("/news.json"),
      },
    ],
  },
  {
    path: "/about",
    element: <h2>About Layout</h2>,
  },
  {
    path: "/auth",
    element: <h2>Authentication Layout</h2>,
  },
  {
    path: "/*",
    element: <h2>Error 404</h2>,
  },
]);
export default router;
