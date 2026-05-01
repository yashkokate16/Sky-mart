import { createContext, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [registeredUsers, setRegisteredUsers] = useState(JSON.parse(localStorage.getItem("reg user")) || []);
  const [loggedInUsers, setLoggedInUsers] = useState(JSON.parse(localStorage.getItem("logged user")) || null);

  return (
    <AuthContext.Provider
      value={{
        registeredUsers,
        setRegisteredUsers,
        loggedInUsers,
        setLoggedInUsers,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;





