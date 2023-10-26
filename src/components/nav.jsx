import { Link, useRoute } from "wouter";

export default function Nav() {
  const [isActive] = useRoute("/");

  return (
    <nav className="drawer">
      <ol>
        <li>
          <Link href="/">
            <a href="/" selected={isActive ? "selected" : undefined}>
              <span className="step">Welcome</span>
            </a>
          </Link>
        </li>
        <li>
          <Link href="/1">
            <a href="/1">
              <span className="step">Blocking</span>
            </a>
          </Link>
        </li>
        <li>
          <Link href="/2">
            <a href="/2">
              <span className="step">
                <code>useTransition</code>
              </span>
            </a>
          </Link>
        </li>
      </ol>
    </nav>
  );
}
