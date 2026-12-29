import { Navigate, Outlet } from "react-router";
import { useAuth } from "./Utils/AuthProvider";

export default function PrivateRoute(){
    const user = useAuth();      
    if (!user?.token){      
        return <Navigate to="/signin" />;
    }

    return <Outlet />;
}