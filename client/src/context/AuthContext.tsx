import { createContext, useEffect, useContext, useState, type ReactNode } from "react";
import { setCartOwner } from "../features/store";
import { type User } from "../types/user";
import API_URL from "../services/api";

interface AuthContextType {
    user : User | null;
    token : string | null;
    isAuthenticated : boolean;
    login : (token : string , user : User) => void;
    logout : () => void;
    isLoading : boolean;
}

const AuthContext = createContext<AuthContextType | null> (null);

interface Props {
    children : ReactNode;
}

export function AuthProvider( {children} : Props){

    

    const [user, setUser] = useState<User | null>(null);

    const [isLoading, setIsLoading] = useState(true);

    const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("token");
    });

    useEffect(() => {
        const fetchProfile = async () => {
            if (!token) {
                setIsLoading(false);
                return;
            }

            try {
                const response = await fetch(`${API_URL}/auth/profile`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error("Session expired!");
                }

                const data = await response.json();

                setCartOwner(data.user.id);
                setUser(data.user);
            }
            catch {
                setCartOwner(null);
                setToken(null);
                setUser(null);
                localStorage.removeItem("token");
            }
            finally {
                setIsLoading(false);
            }
        };

        fetchProfile();
    }, [token]);


    


    const isAuthenticated = Boolean(token && user);

    const login = (token : string, user : User) => {
        setCartOwner(user.id);
        setToken(token);
        setUser(user);
        localStorage.setItem("token", token);
    }

    const logout = () => {
        setCartOwner(null);
        setToken(null);
        setUser(null);
        localStorage.removeItem("token");
    }

    return(
        <AuthContext.Provider value={{
            user,
            token,
            isAuthenticated,
            login,
            logout,
            isLoading
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    const context = useContext(AuthContext);
    if(!context){
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}