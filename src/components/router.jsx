import * as React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Home from "../pages/home";
import About from "../pages/about";

function Router() {
  // console.log may appear twice due to React.StrictMode
  const navigate = useNavigate();
  console.log(performance.now(), "Rendering router...");

  const location = useLocation();
  console.log(performance.now(), location.pathname, location.search);

  React.useEffect(() => {
    navigate(location.pathname, { replace: true });
  }, []);

  return (
    <Routes>
      <Route exact path="/" element={<Home />} />
      <Route exact path="/about" element={<About />} />
    </Routes>
  );
}

export default Router;
