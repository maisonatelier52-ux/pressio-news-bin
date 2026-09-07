import Link from "next/link";
import { categories } from "../../lib/articles";
import MenuButton from "./MenuButton";

function makeSlug(value: string) {
  return value.toLowerCase().replaceAll(" ", "-");
}

export default function Header() {
  return (
    <>
      <header className="header">

        {/* MOBILE MENU */}
        <MenuButton />

        {/* LOGO */}
        <Link
          href="/"
          className="logo"
          aria-label="Pressio home"
        >
          <span className="logoMark">P</span>
          <span className="logoText">RESSIO</span>
        </Link>

        {/* NAVIGATION */}
        <nav
          className="nav"
          aria-label="Primary navigation"
        >
          {categories.map((category) => (
            <Link
              key={category}
              href={`/category/${makeSlug(category)}`}
            >
              {category}
            </Link>
          ))}
        </nav>

        {/* SOCIAL */}
       {/* SOCIAL */}
<div className="socials">

  <a
    href="https://www.facebook.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
  >
    f
  </a>

  <a
    href="https://x.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="X"
  >
    𝕏
  </a>

  <a
    href="https://medium.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Medium"
  >
    Me
  </a>

</div>

      </header>

      <hr />
    </>
  );
}