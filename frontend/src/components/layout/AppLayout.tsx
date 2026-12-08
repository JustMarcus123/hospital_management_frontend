import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";


export default function AppLayout(){

    return(

        <div className="min-h-screen bg-[#f7f9fc]">
            <Sidebar/>
            <div className="lg:pl-64">
                <Header/>
                <main className="mx-auto max-w-[1500px] p-5 lg:p-9">
                    <Outlet/>
                </main>
            </div>
        </div>

    )

}