import * as React from "react";
import {Link, useNavigate, useLocation} from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  console.log(performance.now(), "Rendering home...");
  
  const location = useLocation();
  console.log(performance.now(), location.pathname, location.search);
  
  React.useEffect(() => {
    navigate(location.pathname, { replace: true });
  }, []);

  return (
    <div className="wrapper">
      <h2>Home</h2>
      <div>
        <p>Lorem ipsum</p>
      </div>
    </div>
  );
}
