import { createContext, useContext } from "react";

export const UIContext = createContext({ openContact: () => {}, openProfil: () => {} });
export const useUI = () => useContext(UIContext);
