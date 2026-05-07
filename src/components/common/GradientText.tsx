import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "span" | "h1" | "h2" | "p";
};

export function GradientText({
  children,
  className,
  as: Component = "span",
}: Props) {
  return (
    <Component className={cn("gradient-text font-grotesk", className)}>
      {children}
    </Component>
  );
}
