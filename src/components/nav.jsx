import {Link} from "wouter";

export default function Nav() {
  return (
    <nav className="drawer">
      <ol>
        <li>
          <Link to="/">
            <span className="step">Welcome</span>
          </Link>
        </li>
        <li>
          <Link to="/1">
            <span className="step">Blocking</span>
          </Link>
        </li>
        <li>
          <Link to="/2">
            <span className="step">
              <code>useTransition</code>
            </span>
          </Link>
        </li>
      </ol>
    </nav>
  );
}
