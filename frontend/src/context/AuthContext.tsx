import { getMe, logoutUser, type AuthResponse } from "@/components/services/authService";
import React, { createContext, useContext, useEffect, useState } from "react";


type User = AuthResponse["user"]


interface AuthContextValue{
    user: User | null;
    loading: boolean;
    setUser:(u:User | null) =>void;
    Logout:()=> Promise<void>;
}



 const AuthContext = createContext<AuthContextValue | null>(null);



 export function AuthProvider({children}: {children:React.ReactNode}){

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        getMe()
        .then((res)=>setUser(res.user))
        .catch(()=>setUser(null))
        .finally(()=>setLoading(false));
    },[])

    async function Logout(){
        try{
            await logoutUser();
        }finally{
            setUser(null);
        }
    }


    return (<AuthContext.Provider value={{user,loading,setUser,Logout}}>
        {children}
    </AuthContext.Provider>)


 }




export function useAuth(){

    const ctx = useContext(AuthContext);
    if(!ctx){
        throw new Error("useAuth must be used inside AuthProvider");
    };

    return ctx;

}