import React, { useContext, useEffect, useState } from "react";
import MyContainer from "./MyContainer";
import { Link, NavLink } from "react-router";
import { FaUserAlt } from "react-icons/fa";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user,userSignOut } = useContext(AuthContext);
const [isScrolled, setIsScrolled] = useState(false);



  const handleLogout=() =>{
    userSignOut().then(() =>{
      toast.success('Sign-out Successful')
    }).catch((err) =>{
      toast.error(`Sign-out field please try again ${err.code}`)
    })
  }


    useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const links = (
    <>
      <li>
        <NavLink to={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink to={"/allPlants"}>Plants</NavLink>
      </li>
      <li>
        <NavLink to={"/about"}>About Us</NavLink>
      </li>
      <li>
        <NavLink to={"/contact"}>Contact Us</NavLink>
      </li>
      

      {/* private links only */}
        {
          user && (
            <li>
        <NavLink to={"/profile"}>My Profile</NavLink>
      </li>
          )
        }
        
    </>
  );
  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-[rgba(47,102,88,0.8)] shadow-sm" : "bg-[#2f6658] shadow-md"
      }`}>
      <MyContainer className="navbar">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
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
              tabIndex="0"
              className="menu menu-sm dropdown-content text-base-100 bg-[#2f6658] rounded-box rounded-t-none z-999 w-52 mt-3 p-2  shadow">
              {links}
            </ul>
          </div>
          <Link
            to={"/"}
            className=" text-xl text-white">
            GreenNest
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-white">{links}</ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn m-1 text-[#2f6658]">
                {user.photoURL?(<img
            src={user.photoURL}
            alt={user.displayName || "User"}
            className="w-full h-full object-cover rounded-full"
          />):(<FaUserAlt className="w-8 h-8 text-[#2f6658]"/>)}
              </div>
              <ul
                tabIndex="-1"
                className="dropdown-content menu text-base-100 bg-[#2f6658] rounded-box z-999 w-52  p-2 shadow-sm translate-x-[-135px]">
                <li>
                  <Link
                    to={"/profile"}
                    className="font-semibold text-xl cursor-text">
                    {user.displayName || user.email}
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </ul>
            </div>
          ) : (

              <Link
                to={"/login"}
                className="btn text-[#2f6658] hover:outline outline-base-100 hover:bg-[#2f6658] hover:text-base-100 transition-all">
                Sign in
              </Link>

          )}
        </div>
      </MyContainer>
    </nav>
  );
};

export default Navbar;
