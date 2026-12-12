import type { UserRole } from "@/types/userTypes";

export function RoleHome(role:UserRole){

    switch(role){
        case "Hospital administrator": return "/admin";

        default:return"/"
    };


}