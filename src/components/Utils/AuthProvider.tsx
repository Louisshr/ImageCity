import { createContext, ReactNode, useContext, useState } from "react";

const AuthContext = createContext<AuthProviderValue | null>(null);

export interface SignInItem {
    username: string;
    password: string;
}

interface AuthProviderValue{
    token: string | null;
    user: SignInItem;
    signin: (data: SignInItem) => void;
    mockSignin: (data: SignInItem) => string;
    resetToken: () => void;

}

type AuthProviderProps = {
    children: ReactNode
}

export default function AuthProvider({children}: AuthProviderProps){
    const [user, setUser] = useState<SignInItem>({username: "", password: ""});
    const [token, setToken] = useState(localStorage.getItem("token"));  // TODO: token cannot be stored in localStorage    
    

    const signin = async (data: SignInItem) => {
        try {
            await new Promise((resolve) => setTimeout(resolve, 1000))
            const postData = { email: data.username, password: data.password}          

            const response = await fetch("APIURL", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  'Access-Control-Allow-Origin':'*'
                },
                body: JSON.stringify(postData),
              });

            const res = await response.json();
            if (res) {            
                setToken(res.token);
                localStorage.setItem("token", res.token);                
                return res;
            }
            throw new Error(res.message);
        } catch (error) {
            console.error(error);
        }
    }

    const mockSignin = (data: SignInItem) => {              
        setUser({username: data.username, password: data.password});        
        setToken("testtoken");
        localStorage.setItem("token", "testtoken"); 
        return "testtoken";            
    }

    function resetToken(){
        localStorage.removeItem("token");
        setToken("");
    }

    return (
        <AuthContext.Provider value={{token, user, signin, mockSignin, resetToken}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(AuthContext);
}