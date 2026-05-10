import { UserContextType } from "@/models/UserContextType";
import React, { createContext } from "react";

export type Props = { children: React.ReactNode };

const AuthContext = createContext<UserContextType | undefined>(undefined);

export default AuthContext;
