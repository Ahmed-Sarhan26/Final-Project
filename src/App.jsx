import "./App.css";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Cart from "./Pages/Cart";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Components/Layout/Layout";
import AllProducts from "./Components/Shop/AllProducts";
import Category from "./Components/Shop/Category";
import ProductDetails from "./Pages/ProductDetails";
import FeaturesSection from "./Components/new/FeaturesSection";
import SignUp from "./Pages/SignUp";
import Login from "./Pages/Login";

function App() {
  let router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        {
          path: "shop",
          element: <Shop />,
          children: [
            { index: true, element: <AllProducts /> },
            { path: ":category", element: <Category /> },
          ],
        },
        { path: "product/:id", element: <ProductDetails /> },
        { path: "features", element: <FeaturesSection /> },
        { path: "cart", element: <Cart /> },
        { path: "signup", element: <SignUp /> },
        { path: "login", element: <Login /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
