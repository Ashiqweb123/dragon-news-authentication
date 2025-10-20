import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="flex justify-center items-center flex-col gap-5">
      <img src={logo} alt="logo" />
      <p>Journalism Without Fear or Favour</p>

      <p className="font-semibold">{format(new Date(), "EEEE,MMMM MM,yyyy")}</p>
    </div>
  );
};

export default Header;
