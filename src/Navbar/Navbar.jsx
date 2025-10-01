import React, { useState } from "react";
import Navlink from "./Navlink";
import { Menu, X } from "lucide-react";
import Hamburger from "hamburger-react";

const navItems = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Blog", path: "/blog" },
  { id: 5, name: "Contact", path: "/contact" },
];

const links = navItems.map((route) => (
  <Navlink key={route.id} route={route}></Navlink>
));

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="mt-5 flex justify-between items-center">
      {/* <ul className="flex gap-5 justify-center items-center">
        {navItems.map((item) => (
          <li>
            
          </li>
        ))}
      </ul> */}

      <div className="flex gap-2 items-center">
        {/* <span
          className="md:hidden flex gap-2 cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <X></X> : <Menu></Menu>}
        </span> */}

        <Hamburger onToggle={() => setOpen(!open)}></Hamburger>

        <span className="">
          <h2 className="text-3xl font-bold text-green-700">LOGO</h2>
          <ul
            className={`${open ? "block" : ""} 
         bg-gray-700 w-full h-screen  py-2 text-center space-y-2 rounded-sm absolute duration-500 text-xl mt-5 ${
           open ? "right-0" : "-right-1000"
         }`}
          >
            {links}
          </ul>
        </span>
      </div>

      {/* breaking into compo */}
      <ul className="gap-5 hidden md:flex">{links}</ul>

      <button className="border px-2 h-[30px] w-20 bg-gradient-to-r from-green-800 cursor-pointer">
        Click
      </button>
    </nav>
  );
};

export default Navbar;
