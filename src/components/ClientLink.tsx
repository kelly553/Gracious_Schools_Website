import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { navigate } from "../navigation";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
};

export function ClientLink({ to, className, children, onClick, ...rest }: Props) {
  return (
    <a
      href={to}
      className={className}
      {...rest}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (e.button !== 0) return;
        const target = (e.currentTarget as HTMLAnchorElement).target;
        if (target && target !== "_self") return;
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
