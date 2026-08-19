"use client";

import { StoreProvider } from "@/lib/store";
import Providers from "@/components/Providers";

export default function AppProviders({ children }) {
  return (
    <StoreProvider>
      <Providers>{children}</Providers>
    </StoreProvider>
  );
}
