import React from "react";
import Marquee from "react-fast-marquee";

const LatestNews = () => {
  return (
    <div className="flex items-center gap-3 bg-gray-300 p-3">
      <p className="text-base-100 bg-red-500 px-3 py-2">Latest News...</p>
      <Marquee pauseOnHover={true} speed={60}>
        <p className="font-bold">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex aperiam
          quibusdam dignissimos.
        </p>
        <p className="font-bold">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex aperiam
          quibusdam dignissimos.
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;
