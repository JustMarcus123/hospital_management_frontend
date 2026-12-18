import { apiRequest } from "@/lib/API";
import type { EmployeeForm } from "@/pages/Hr/addEmployee";

export interface EmployeeRegisterType {
  employee: {
    fullName: string;
    // lastName: string;
    gender: string;
    dateOfBirth: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    // employeeId: string;
    department: string;
    designation: string;
    employmentType: string;
    joiningDate: string;
    reportingManager: string;
    salary: string;
    workShift: string;
    emergencyName: string;
    emergencyRelation: string;
    emergencyPhone: string;
  };
}

export async function EmployeeRegister(payload: EmployeeForm) {
    return apiRequest("/auth/employeeRegister",{
        method:"POST",
        body:JSON.stringify(payload)
    })
}
