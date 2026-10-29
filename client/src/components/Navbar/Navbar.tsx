import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.scss";
import Logo from "../Logo/Logo";
import PageLink from "../PageLink/PageLink";
import NavbarSearch from "./NavbarSearch";

const LINKS = [
  { label: "Ana Sayfa", path: "/" },
  { label: "Veri Seti", path: "/dataset" },
  { label: "Öneriler", path: "/recommend" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <div className="navbar__left">
          <PageLink to="/" className="navbar__logo" aria-label="MOVINEURA ana sayfa">
            <span className="navbar__brand">
              <Logo size="md" />
            </span>
          </PageLink>
        </div>

        <div className="navbar__center">
          <div className="navbar__center-inner">
            {LINKS.map((l) => (
              <PageLink
                key={l.path}
                to={l.path}
                className={`navbar__link${pathname === l.path ? " navbar__link--active" : ""}`}
              >
                {l.label}
              </PageLink>
            ))}
          </div>
        </div>

        <div className="navbar__right">
          <NavbarSearch />
        </div>
      </div>
    </nav>
  );
}
