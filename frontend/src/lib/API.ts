const API_VITE_URL = import.meta.env.VITE_API_BASE_URL;


export async function apiRequest <T>(
    endpoints: string,
    options: RequestInit ={},
):Promise <T>{

const isFormData = options.body instanceof FormData;

const response = await fetch(`${API_VITE_URL}${endpoints}`,{
    ...options,
    credentials:"include",
    headers:{
        ...(isFormData)?{}:{"content-type":"application/json"},
        ...options.headers
    },
});



const responseText = await response.text();

const data = responseText ? JSON.parse(responseText):null;


    console.log("API URL:", `${API_VITE_URL}${endpoints}`);
    console.log("Status:", response.status);
    console.log("Response:", responseText);

    if(!response.ok){
        throw new Error(
            data.message || data.error || "something went wrong",
        );
    }

    return data as T

}