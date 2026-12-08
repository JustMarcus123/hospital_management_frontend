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


export function RegisterUser(payload :RegisterForm){

    return apiRequest("/auth/register",{
        method: "POST",
        body: JSON.stringify(payload)
    })

}