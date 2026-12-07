import Image from "next/image";
import Link from "next/link";

// 530×159 — both logo files share the same canvas size
const ASPECT = 530 / 159;

export function Logo({
  href = "/",
  size = "default",
  variant = "blue",
  className = "",
}: {
  href?: string;
  size?: "default" | "prize";
  variant?: "blue" | "white";
  className?: string;
}) {
  const height = size === "prize" ? 34 : 40;
  const width = Math.round(height * ASPECT);
  // "blue"  → full "The Witsprouts Project" mark (for light/white backgrounds)
  // "white" → ochre WITSPROUTS wordmark (for dark/teal backgrounds)
  const src = variant === "white" ? "/brand/logo-on-dark.png" : "/brand/logo-on-light.png";
  return (
    <Link href={href} className={`flex items-center ${className}`}>
      <Image
        src={src}
        alt="The Witsprouts Project"
        width={width}
        height={height}
        priority
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
