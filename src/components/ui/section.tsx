import * as React from "react";

import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  spacing?: "default" | "sm" | "none";
};

function Section({
  className,
  spacing = "default",
  ...props
}: SectionProps) {
  return (
    <section
      data-slot="section"
      className={cn(
        spacing === "default" && "py-section-sm sm:py-section",
        spacing === "sm" && "py-section-sm",
        className
      )}
      {...props}
    />
  );
}

export { Section };
