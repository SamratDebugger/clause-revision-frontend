import { createContext, useContext, useState } from "react";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be use within a authProvider");
  }
  return context;
};

export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const data = { currentUser };
  return <AuthContext value={data}>{children}</AuthContext>;
}
