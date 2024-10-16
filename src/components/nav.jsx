import { NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <nav>
      <ol>
        <li>
          <NavLink to="/?a=b">
            <span className="step">Home</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/about?a=b">
            <span className="step">
              <code>About</code>
            </span>
          </NavLink>
        </li>
      </ol>
    </nav>
  );
}
