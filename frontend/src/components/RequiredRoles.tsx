import { useAuth } from "@/context/AuthContext";
import type { UserRole } from "@/types/userTypes";
import type React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { RoleHome } from "./RoleHomes";


export function RequiredRole({roles,children}: {roles:UserRole[]; children:React.ReactNode}){

    const {user, loading} = useAuth();
    const Location = useLocation();

    if(loading){
        return <p>loading..</p>
    }

    if(!user){

        return(
            <Navigate to={`/?next=${encodeURIComponent(Location.pathname)}`} replace/>
        )

    }

    //logged in but wrong role -> send them to their own home
    if(!roles.includes(user.role)){
        return(
            <Navigate to={RoleHome(user.role)} replace/>
        )
    }

     return <>{children}</>;

}