import type { ReactNode } from "react";
import styles from "./ActionLink.module.css";

interface ActionLinkProps {
  href: string;
  children: ReactNode;
}

export function ActionLink({ href, children }: ActionLinkProps) {
  return (
    <a href={href} className={styles.link} data-toy="press" data-jelly="">
      {children}
    </a>
  );
}
