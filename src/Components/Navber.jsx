import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navber = () => {

    return (
        <div>
           <div className="navbar bg-orange-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <NavLink className="font-bold text-black">Home</NavLink>
        <NavLink to="/about" className="font-bold text-black">about</NavLink>
        <NavLink className="font-bold text-black">Sarvise</NavLink>
        <NavLink className="font-bold text-black">Contact</NavLink>
        
        
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
        <NavLink className="pl-3 font-bold text-black">Home</NavLink>
        <NavLink to="/about" className="pl-3 text-black">about</NavLink>
        <NavLink className="pl-3 text-black">Sarvise</NavLink>
        <NavLink className="pl-3 text-black">Contact</NavLink>
    </ul>
  </div>
  <div className="navbar-end">
    <Link to="/login" className='hover:bg-lime-200 btn border-none btn-active text-xl font-bold text-gray-900 bg-lime-700'>Login</Link>
  </div>
</div>
        </div>
    );
};

export default Navber;