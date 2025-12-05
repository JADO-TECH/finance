import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = () => {
    return (
        <div className="flex bg-gray-50 min-h-screen">
            {/* Sidebar - Fixed on the left */}
            <Sidebar />
            
            {/* Main Content Area */}
            <div className="flex-1 ml-64 flex flex-col">
                {/* Navbar - Optional top bar */}
                <Navbar />
                
                {/* Page Content - This is where your routes render */}
                <main className="flex-1 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default Layout;