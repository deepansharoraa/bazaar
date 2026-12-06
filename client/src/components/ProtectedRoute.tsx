import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute(){
    const {isAuthenticated, isLoading} = useAuth();

    if(isLoading){
        return <p>Checking authentication ...</p>
    }

    return isAuthenticated ? <Outlet/> : <Navigate to="/login" replace/>
}