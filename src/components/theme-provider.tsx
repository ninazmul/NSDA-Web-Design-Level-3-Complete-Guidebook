"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { ComponentProps } from "react";

export function ThemeProvider(props: ComponentProps<typeof NextThemeProvider>) {
  return <NextThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} {...props} />;
}
