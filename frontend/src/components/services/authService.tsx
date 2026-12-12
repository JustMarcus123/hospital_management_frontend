import { apiRequest } from "@/lib/API";
import type { RegisterForm } from "@/pages/auth/Register";
import type { UserRole } from "@/types/userTypes";

// export interface RegisterInput{
//     fullname: string;
//     fullName: string;
//   email: string;
//   organization: string;
//   role: string;
//   password: string;
//   confirmPassword: string;
// }

interface LoginPayload{
     email: string;
  password: string;
}

 export interface AuthResponse{
    user:{
        id: string;
        fullname: string;
        email:string;
        role: UserRole;
        organization: string
    }
}

// export interface AuthUser{
//     user: LoginResponse
// }


export function RegisterUser(payload :RegisterForm){

    return apiRequest<AuthResponse>("/auth/register",{
        method: "POST",
        body: JSON.stringify(payload)
    })

}

export function LoginUser(payload: LoginPayload):Promise<AuthResponse>{

    return apiRequest("/auth/login",{
        method:"POST",
        body:JSON.stringify(payload)
    })

}

export function getMe(){
    return apiRequest<AuthResponse>("/auth/me")
}

export function logoutUser(){
    return apiRequest<{message:string}>("/auth/logout",{method:"POST"});
}