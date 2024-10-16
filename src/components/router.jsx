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
  const navigate = useNavigate();
  const location = useLocation();

  console.log(performance.now(), "Rendering <Router>");
  console.log(performance.now(), {
    pathname: location.pathname,
    search: location.search,
  });

  React.useEffect(() => {
    console.log("Removing querystring...");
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
