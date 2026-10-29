import "./Logo.scss";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/** Kırmızı, kalın MOVINEURA yazı logosu (Poppins). */
export default function Logo({ size = "md", className = "" }: LogoProps) {
  return (
    <span className={`logo logo--${size} ${className}`} aria-label="MOVINEURA">
      <span className="logo__text">
        MOVI<span className="logo__text-accent">NEURA</span>
      </span>
    </span>
  );
}
