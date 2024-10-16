import * as React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const history = useHistory();
  
  console.log("Home:", history)
  
  return (
    <div className="wrapper">
      <h2>Home</h2>
      <div>
        <p>Lorem ipsum</p>
      </div>
    </div>
  );
}
