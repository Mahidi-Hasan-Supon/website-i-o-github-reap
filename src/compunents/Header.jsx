import React from "react";
import { Link } from "react-router";

const Header = () => {
  return (
    <div className="bg-base-100 shadow-sm p-5">
      <div className="navbar ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>contact us</a>
              </li>
              <li>
                <a>Whomal</a>
              </li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Website.com</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>contact us</a>
            </li>
            <li>
              <a>Whomal</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end gap-2">
          <Link className="btn btn-primary">Sign Up</Link>
          <Link className="btn btn-secondary">Sign IN</Link>
        </div>
        <br />
     
      </div>
         <div className="">
          <Link to='/freewebsite' className="ml-6">Free Website</Link>
          <Link to='/domainname' className="ml-6">Domain Name</Link>
          <Link to='/websitehosting' className="ml-6">Website & Hosting</Link>
          <Link to='/emailhosting' className="ml-6">Email Hosting</Link>
          <Link to='/params' className="ml-6">Params</Link>
          <Link to='/resources' className="ml-6">Resources</Link>
        </div>
    </div>
  );
};

export default Header;
