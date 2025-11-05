"use client";

import { CssBaseline } from "@mui/material";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
const muiCache = createCache({ key: "mui", prepend: true });

export function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <CacheProvider value={muiCache}>
      <CssBaseline />
      {children}
    </CacheProvider>
  );
}
