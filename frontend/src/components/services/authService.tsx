import { apiRequest } from "@/lib/API";
import type { RegisterForm } from "@/pages/auth/Register";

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

interface LoginResponse{
    id: string;
    fullname: string;
    email:string;
    role: string;
    organization: string
}


export function RegisterUser(payload :RegisterForm){

    return apiRequest("/auth/register",{
        method: "POST",
        body: JSON.stringify(payload)
    })

}

export function LoginUser(payload: LoginPayload):Promise<LoginResponse>{

    return apiRequest("/auth/login",{
        method:"POST",
        body:JSON.stringify(payload)
    })

}