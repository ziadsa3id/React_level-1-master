import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/home";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import About from "./pages/About";
import { useContext } from "react";
import ThemeContext from "./comp/ThemeContext";
import Categories from "./pages/categories";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/About",
    element: <About />,
  },
  {
    path: "/Categories",
    element: <Categories />,
  },
  {
    path: "/Signin",
    element: <Signin />,
  },
  {
    path: "/Signup",
    element: <Signup />,
  },

  {
    path: "/Profile",
    element: <Profile />,
  },
]);

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <>
      <div className={`Theme ${theme}`}>
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;
