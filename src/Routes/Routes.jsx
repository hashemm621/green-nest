import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../Pages/Home";
import PlantDetails from "../Pages/PlantDetails";
import AllPlants from "../Pages/AllPlants";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Profile from "../Pages/Profile";
import PrivetRoute from "../PrivetRoute/PrivetRoute";
import PageNotFound from "../Components/PageNotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },

      { path: "/allPlants", element: <AllPlants /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      {
        element: <PrivetRoute></PrivetRoute>,
        children: [
          {
            path: "/plantDetails/:id",
            element: <PlantDetails />,
          },
          {
            path: "/profile",
            element: <Profile />,
          },
        ],
      },
    ],
  },
  { path: "*", element: <PageNotFound /> },
]);

export default router;

