import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import store from '../store/store' 

// Pages & Layouts
import App from "./App";
import Home from "./pages/auth/Home";
import LoginPage from "./pages/auth/Login";
import Signup from "./pages/Signup";
import Logout from './components/auth/Logout'
import AuthLayout from "./components/auth/authLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "", element: <Home /> },
      { path: "auth/login", element: <LoginPage /> },
      { path: "auth/signup", element: <Signup /> },
      {
        element: <AuthLayout roles={["EMPLOYEE", "HR", "ADMIN"]} />,
        children: [{ path: "auth/logout", element: <Logout /> }],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
