import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../layouts/Home";
import CoursesDetails from "../components/CoursesDetails";
import SignUp from "../pages/SignUp";
import Login from "../pages/Login";
import { PrivateRoute } from "./PrivateRoute";
import UserProfile from "../components/UserProfile";
import ForgotPassword from "../components/ForgotPassword";
import PageNotFound from "../pages/404_Pages/PageNotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/course-details/:id",
        errorElement: <PageNotFound />,
        element: (
          <PrivateRoute>
            <CoursesDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "sign-up",
        element: <SignUp></SignUp>,
      },

      {
        path: "login",
        element: <Login></Login>,
      },

      {
        path: "profile",
        element: (
          <PrivateRoute>
            <UserProfile></UserProfile>
          </PrivateRoute>
        ),
      },

      {
        path: "forgot-password",
        element: <ForgotPassword></ForgotPassword>,
      },
    ],
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
]);

export default router;
