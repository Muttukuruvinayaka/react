import { createBrowserRouter } from "react-router-dom";
import Home from "../components/Home";
import About from "../components/About";
import Product from "../components/Product";
import Contact from "../components/Contact";
import Support from "../components/Support";
import Layout from "../components/Layout";
import NotFound from "../components/NotFound";
import Login from "../components/Login";
import ProtectedRoute from "../components/ProtectedRoute";
import Student from "../components/Student";

const isAuth = false;

const routes = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute isAuth={isAuth}>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/product",
        element: <Product />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/support",
        element: <Support />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path:"/student",
    element:<Student/>
  }
]);

export default routes;
