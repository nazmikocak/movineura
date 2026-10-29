import type { MouseEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface Props {
  to: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

/** Menü linki; zaten o sayfadaysa yeniden yönlendirmek yerine başa kaydırır. */
export default function PageLink({ to, children, ...rest }: Props) {
  const { pathname } = useLocation();

  const handleClick = (e: MouseEvent) => {
    // Ctrl/Shift/Cmd ile tıklamada tarayıcının yeni sekme davranışı korunur
    if (pathname !== to || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
