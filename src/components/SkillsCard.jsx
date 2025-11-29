import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router";

const SkillsCard = ({ skill }) => {
  const navigete = useNavigate();
  const {
    skillName,
    providerName,
    thumbnailImage,
    slotsAvailable,
    rating,
    description,
    price,
    skillId,
  } = skill;

  const handleCourseDetails = (id) => {
    navigete(`/course-details/${id}`);
  };
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden">
      <img
        src={thumbnailImage}
        alt={skillName}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold">{skillName}</h4>
            <div className="text-xs text-gray-500">by {providerName}</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold">${price}</div>
            <div className="text-xs text-gray-500 flex gap-2 items-center">
              {rating} <FaStar color="#fff220" />
            </div>
          </div>
        </div>

        <p className="mt-3 text-sm text-gray-600 line-clamp-2">{description}</p>

        <div className="mt-4 flex justify-between items-center">
          <button
            onClick={() => handleCourseDetails(skillId)}
            className="px-4 py-1.5 rounded bg-linear-to-r from-blue-600 to-purple-600  hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl text-white text-sm cursor-pointer"
          >
            View Details
          </button>
          <div className="text-xs text-gray-500">Slots: {slotsAvailable}</div>
        </div>
      </div>
    </div>
  );
};

export default SkillsCard;
