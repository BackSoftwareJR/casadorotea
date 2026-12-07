import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  as: Component = "section",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "section" | "article" | "div";
  id?: string;
  delay?: number;
  duration?: number;
  noAnimation?: boolean;
}) {
  return (
    <Component id={id} className={cn(className)}>
      {children}
    </Component>
  );
}
