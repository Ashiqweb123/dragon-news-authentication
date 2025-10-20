import React from "react";
import { NavLink } from "react-router";
import user from "../assets/user.png";
const Navbar = () => {
  return (
    <div className="flex justify-between my-3">
      <div className="left"></div>
      <div className="nav flex gap-3 ">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>
      <div className="logo flex gap-3">
        <img src={user} alt="user" />
        <button className="btn btn-accent">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
