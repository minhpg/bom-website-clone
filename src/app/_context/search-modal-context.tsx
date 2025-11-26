"use client";

import { createContext, useContext, useState } from "react";
import { SearchModal } from "../_components/home/search-modal";

export interface ISearchModalContext {
  searchOpen: boolean;
  setSearchOpen: (searchOpen: boolean) => void;
}

export const SearchModalContext = createContext<
  ISearchModalContext | undefined
>(undefined);

export function SearchModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <SearchModalContext.Provider value={{ searchOpen, setSearchOpen }}>
      {children}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </SearchModalContext.Provider>
  );
}

export function useSearchModal() {
  const context = useContext(SearchModalContext);
  if (!context) {
    throw new Error("useSearchModal must be used within a SearchModalProvider");
  }
  return context;
}
