import React from "react";
import { FaStar } from "react-icons/fa";

const TopRatedProviders = ({ skill }) => {
  const { providerImage, providerName, rating } = skill;
  return (
    <div className="bg-white p-4 rounded shadow text-center border-2 border-transparent hover:border-[#39ff14] hover:shadow-lg transition-all duration-300">
      <div className="w-20 h-20 mx-auto rounded-full overflow-hidden mb-2">
        <img
          src={providerImage}
          alt={providerName}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="font-medium">{providerName}</div>
      <div className="text-xs text-gray-500 flex items-center justify-center gap-2">
        {rating} <FaStar color="#fff220" />
      </div>
    </div>
  );
};

export default TopRatedProviders;
