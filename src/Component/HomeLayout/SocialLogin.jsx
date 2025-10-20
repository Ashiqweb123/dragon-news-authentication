import React from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const SocialLogin = () => {
  return (
    <div>
      <h2 className="font-bold ">Social Login</h2>
      <div className="space-y-3 my-3">
        <button className="btn w-full btn-outline">
          {" "}
          <FcGoogle size={20} />
          Login with google
        </button>
        <button className="btn w-full btn-outline">
          {" "}
          <FaGithub size={24} /> Login with Github
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;
