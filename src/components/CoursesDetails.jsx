import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

const CoursesDetails = () => {
  const { skillsData } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [enroll, setEnroll] = useState(false);
  const skill = skillsData.find((coures) => coures.skillId == id);

  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    setEnroll(true);
    toast.success("Congratulations! You have successfully joined this course.");
  };

  const {
    skillName,
    providerName,
    thumbnailImage,
    slotsAvailable,
    rating,
    description,
    price,
    category,
  } = skill;
  return (
    <div className="my-20 md:max-w-9/12 mx-auto min-h-screen">
      <div className="p-4 flex justify-between items-start">
        <div>
          <h4 className="text-xl font-semibold">{skillName}</h4>
          <div className="text-sm text-gray-500">
            by {providerName} • {category}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
        <img
          src={thumbnailImage}
          alt={skillName}
          className="w-full h-[350px] object-fit rounded md:col-span-2"
        />

        <div className="md:col-span-2">
          <p className="text-sm text-gray-700">{description}</p>
          <div className="mt-4 flex items-center gap-4">
            <div className="font-bold text-lg">${price}</div>
            <div className="text-sm text-gray-500">Rating: {rating} ★</div>
            <div className="text-sm text-gray-500">Slots: {slotsAvailable}</div>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <input
              name="name"
              required
              placeholder="Your name"
              className="w-full border rounded px-3 py-2"
            />
            <input
              name="email"
              required
              type="email"
              placeholder="Your email"
              className="w-full border rounded px-3 py-2"
            />
            <div className="flex gap-2">
              <button
                disabled={enroll}
                type="submit"
                className={`${
                  enroll
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-linear-to-r from-blue-600 to-purple-600  hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl cursor-pointer"
                } px-4 py-2 text-white rounded `}
              >
                {enroll ? "Enrolled" : "Enroll Now"}
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-4 py-2 border rounded cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CoursesDetails;
