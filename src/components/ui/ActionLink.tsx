import type { ReactNode } from "react";
import { classNames } from "@/lib/css";
import plate from "./ActionLink.module.css";

type PlateTone = "primary" | "secondary";
type PlateSize = "compact" | "regular" | "hero";

interface ActionLinkProps {
  href: string;
  tone?: PlateTone;
  size?: PlateSize;
  opensNewTab?: boolean;
  className?: string;
  children: ReactNode;
}

export function ActionLink({
  href,
  tone = "primary",
  size = "regular",
  opensNewTab,
  className,
  children,
}: ActionLinkProps) {
  return (
    <a
      href={href}
      className={classNames(plate.plate, plate[tone], plate[size], className)}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
      data-toy="press"
      data-jelly=""
    >
      {children}
    </a>
  );
}
