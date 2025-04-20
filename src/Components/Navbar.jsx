import { Link } from "react-router-dom";


const Navbar = () => {

    return (
        <>
    <div className="pt-7 navbar rounded border-2 bg-[#27292c] shadow-sm text-white">
  <div  className="ml-5 mr-5 text-xl"> MyBrainMemory
  </div>
  <div className="flex-none relative ml-auto">
    <ul className="menu menu-horizontal px-1">
            <li><Link to="/">Notes</Link></li>
            <li><Link to="/editnotes">Edit Notes</Link></li> 
            <li><Link to="/login">Log In</Link> </li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/logout">LogOut</Link></li>
   
    </ul>
  </div>
</div>
        
        </>
    );

};

export default Navbar;
