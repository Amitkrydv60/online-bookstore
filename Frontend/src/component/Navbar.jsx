import React from 'react'
import { useEffect} from  'react'
import Login from "../component/Login";
import {useAuth} from "../context/AuthProvider";
export default function Navbar() {

  const [authUser,setAuthUser]=useAuth()
console.log(authUser);


 return (
   <>

   <div className="navbar bg-base-100 shadow-sm   max-w-screen-2*1 container mx-auto md:px-20 px-4 fixed top-0 left-0right-0">

    
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
       <li><a href="/">Home</a></li>
      <li><a>About </a></li>
      <li><a href="/Course">Course</a></li>
      <li><a>Contact</a></li>
      </ul>
    </div>
    <a className="btn btn-ghost text-x3 font-bold">Bookstore</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      
      <li><a href="/">Home</a></li>
      <li><a>About </a></li>
      <li><a href="/Course">Course</a></li>
      <li><a>Contact</a></li>
      
    </ul>
  </div>
<label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" className="grow" placeholder="Search" />
  <kbd className="kbd kbd-sm">⌘</kbd>
  <kbd className="kbd kbd-sm">K</kbd>
</label>
  
  <div className="navbar-end">
    <a className="btn bg-base-content text-white px-3 py-2 rounded-md hover:bg-slate-800 duration-300 cursor-pointer" 
    onClick={()=> 
document.getElementById("my_modal_3").showModal()

    }
   > Login
    </a>
<Login/>
  </div>
</div>
   </>
  )
}
