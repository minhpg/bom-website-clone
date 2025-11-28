"use client";

import NextAdapterApp from "next-query-params/app";
import { QueryParamProvider } from "use-query-params";
import { TRPCReactProvider } from "~/trpc/react";
import { SearchModalProvider } from "./search-modal-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryParamProvider adapter={NextAdapterApp}>
      <TRPCReactProvider>
        <SearchModalProvider>{children}</SearchModalProvider>
      </TRPCReactProvider>
    </QueryParamProvider>
  );
}
