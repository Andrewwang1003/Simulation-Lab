export const SITE_NAME = process.env.NEXT_PUBLIC_APP_NAME ?? "Simulation Lab";

export const NAV_LINKS = [
  { href: "/#simulations", label: "Simulations" },
  { href: "/#about", label: "PID arm breakdown" },
  { href: "/#how-it-works", label: "How it works" },
] as const;
