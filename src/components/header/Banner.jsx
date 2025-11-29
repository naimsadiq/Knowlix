import React, { useContext } from "react";
import bannerImg from "../../assets/banner img.jpg";
import { AuthContext } from "../../context/AuthContext";
const Banner = () => {
  const { skillsData } = useContext(AuthContext);
  const topRating = skillsData.sort((a, b) => b.rating - a.rating).slice(0, 1);
  return (
    <div className="mt-20 md:max-w-9/12 mx-auto">
      <div className="flex flex-col gap-10 lg:flex-row-reverse items-center">
        <img
          src={bannerImg}
          className="md:max-w-[600px] rounded-lg shadow-2xl"
        />
        <div className="px-3 md:px-0">
          <h1 className="md:text-5xl md:font-bold text-2xl font-medium">
            Exchange Skills. Gain Knowledge. Transform Your Life.
          </h1>
          <p className="md:py-6 py-2">
            Discover top-rated Video & Photo Editing courses. Unlock your
            creativity and master professional editing skills. Share your
            expertise and start earning today!
          </p>
          <a
            href="#skills"
            className="btn bg-linear-to-r from-blue-600 to-purple-600  hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl btn-primary"
          >
            Browse Skills
          </a>

          <div className="mt-13 grid md:grid-cols-3 grid-cols-1 gap-6 ">
            <div className="p-3 bg-white rounded shadow-sm text-center hover:shadow-lg cursor-pointer">
              <div className="text-2xl font-bold">{skillsData.length}+</div>
              <div className="text-xs text-gray-500">Skill Types</div>
            </div>
            <div className="p-3 bg-white rounded shadow-sm text-center hover:shadow-lg cursor-pointer">
              <div className="text-2xl font-bold">{topRating[0].rating}</div>
              <div className="text-xs text-gray-500">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
