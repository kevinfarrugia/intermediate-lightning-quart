import { Link } from "react-router-dom";
import { useResolvedPath } from "react-router";

export default function Nav() {
  const url = useResolvedPath("").pathname;
  const [isHomeActive] = url === "/";
  const [isAboutActive] = url === "/about";

  return (
    <nav className="drawer">
      <ol>
        <li className={isHomeActive ? "selected" : undefined}>
          <Link href="/">
            <a href="/">
              <span className="step">Home</span>
            </a>
          </Link>
        </li>
        <li className={isAboutActive ? "selected" : undefined}>
          <Link href="/about">
            <a href="/about">
              <span className="step">
                <code>About</code>
              </span>
            </a>
          </Link>
        </li>
      </ol>
    </nav>
  );
}
