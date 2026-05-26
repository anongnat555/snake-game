import Link from "next/link";
import type { ReactNode } from "react";

type PrimaryLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function PrimaryLink({ href, children, variant = "primary" }: PrimaryLinkProps) {
  const styles =
    variant === "primary"
      ? "bg-fig text-white shadow-soft hover:bg-berry"
      : "bg-white text-fig ring-1 ring-petal hover:bg-mist";

  return (
    <Link
      className={`focus-ring inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-black transition ${styles}`}
      href={href}
    >
      {children}
    </Link>
  );
}
