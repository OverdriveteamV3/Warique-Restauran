import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex min-h-11 items-center justify-center gap-2 px-5 text-[13px] font-semibold tracking-[.01em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-45 rounded-full", {
  variants: {
    variant: {
      primary: "bg-primary text-surface hover:bg-foreground",
      accent: "bg-accent text-foreground hover:brightness-105",
      dark: "bg-foreground text-surface hover:bg-primary",
      outline: "border border-foreground/25 bg-transparent text-foreground hover:bg-foreground/5",
      ghost: "rounded-xl hover:bg-secondary/70",
      link: "min-h-0 rounded-none px-0 underline underline-offset-4 hover:text-accent",
    },
    size: { default: "min-h-11", small: "min-h-9 px-4 text-[12px]", large: "min-h-12 px-8 text-sm" },
  },
  defaultVariants: { variant: "primary", size: "default" },
});

export function Button({ className, variant, size, asChild = false, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
