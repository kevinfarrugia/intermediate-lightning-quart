import * as React from "react";
import { Link } from "react-router-dom";
import {useNavigate, useLocation} from "react-router";

export default function Home() {
  const navigate = useNavigate();
  console.log("Home", navigate);

  return (
    <div className="wrapper">
      <h2>Home</h2>
      <div>
        <p>Lorem ipsum</p>
      </div>
    </div>
  );
}
