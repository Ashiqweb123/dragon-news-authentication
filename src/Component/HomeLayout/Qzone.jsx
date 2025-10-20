import React from "react";
import swimmingImg from "../../assets/swimming.png";
import classImg from "../../assets/class.png";
import playImg from "../../assets/playground.png";
const Qzone = () => {
  return (
    <div>
      <h2 className="font-bold mb-3">Qzone</h2>
      <div className="flex flex-col items-center">
        <img src={swimmingImg} alt="" />
        <img src={classImg} alt="" />
        <img src={playImg} alt="" />
      </div>
    </div>
  );
};

export default Qzone;
