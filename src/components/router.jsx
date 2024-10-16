import { createBrowserRouter, RouterProvider, Routes, Route } from "react-router-dom";
import Home from "../pages/home";
import About from "../pages/about";

function Router() {
  return (
    <Routes>
      <Route exact path="/" element={<Home />} />
    </Routes>
  );
}

export default Router;
