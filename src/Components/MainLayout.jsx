import Navbar from "./Navbar";
import { Link,useOutletContext, Outlet} from "react-router-dom";
import Footer from "./Footer";

const MainLayout = () => {

    return (

        <>
        <div className= "min-h-screen flex flex-col bg-gradient-to-br from-[#dbe0e3] to-[#15016d]">
         
                <Navbar />
                <main className="flex-grow p-4">
                <Outlet />
                <Footer />
                </main>
        </div>
        </>
    );
};

export default MainLayout;
