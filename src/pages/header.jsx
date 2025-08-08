import { useState } from "react";
import { Link } from "react-router-dom"

function Header(){
    const [isNavOpen, setIsNavOpen] =useState(false);

    function handleisopen(){
        if(isNavOpen===false){
            setIsNavOpen(true)
        }else{
            setIsNavOpen(false)
        }
    }
    return <>
    <div className="flex justify-between bg-gray-200 text-gray-700 py-3 sm:px-10 px-3 items-center">
        <h1 className="text-4xl font-semibold">UserPortolio</h1>
        <i onClick={handleisopen} className="fa-solid fa-bars text-3xl sm:hidden"></i>
        <div className="sm:flex hidden gap-14 items-center">
        <ul className="sm:flex hidden gap-10  text-2xl font-semibold">
           <Link to="/"> <li className="hover:text-slate-950">Home</li></Link>
           <Link to="users"> <li className="hover:text-slate-950" >Users</li></Link>
            <Link to="About"><li className="hover:text-slate-950">About</li></Link>
        </ul>

    <button className="bg-white text-gray-500  px-11 py-3 rounded-full text-xl hover:bg-slate-400 hover:text-white">SinUp</button>
    </div>
    </div>
    <div style={{display:isNavOpen===true?"block":""}} className="bg-gray-200 text-black h-40 w-full text-center hidden">
         <ul className="  text-2xl font-semibold pt-5">
           <Link to="/"> <li className="hover:bg-slate-500 py-1 hover:text-white">Home</li></Link>
           <Link to="users"> <li className="hover:bg-slate-500 py-1 hover:text-white" >Users</li></Link>
            <Link to="About"><li className="hover:bg-slate-500 py-1 hover:text-white">About</li></Link>
        </ul>

    </div>
    
    
    
    </>
}
export default Header