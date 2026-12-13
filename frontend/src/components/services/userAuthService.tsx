import { apiRequest } from '@/lib/API';


export interface userResponse{
    fullName:string
    email:string
    phone:string
    role:string
    department:string
    status:string
    password:string
    confirmPassword:string
}


export async function UserRegister(payload: userResponse){

    return apiRequest("/auth/userRegister",{
        method: "POST",
        body:  JSON.stringify(payload)
    })

}