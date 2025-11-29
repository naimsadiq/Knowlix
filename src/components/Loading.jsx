import React from "react";
import { PulseLoader } from "react-spinners";

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <PulseLoader color="#8219fa" />
    </div>
  );
};

export default Loading;
