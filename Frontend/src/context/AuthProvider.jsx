import React, { useState,useContext, createContext} from "react";
export const AuthContext= createContext();

export default function AuthProvider({children}) {
    const initialAuthUser= localStorage.getItem("users");
    const [authUser, setAuthUser]=useState(
        initialAuthUser ? JSON.parser(initialAuthUser): undefined);
    
  return (
   <AuthContext.Provider value={[ authUser, setAuthUser ] } >
    {children}
   </AuthContext.Provider>
  );

}
export const useAuth=()=> useContext(AuthContext)
