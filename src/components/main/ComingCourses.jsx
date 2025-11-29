import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import SkillsCard from "../SkillsCard";

const ComingCourses = () => {
  const { skillsData } = useContext(AuthContext);
  const filteredSkillsData = skillsData.filter(
    (skill) => skill.isUpcoming === true
  );
  return (
    <div className="mb-10 mt-20 md:max-w-9/12 mx-auto px-3 md:px-0">
      <h2 className="md:text-3xl md:font-bold text-2xl font-semibold mb-2">
        Coming Soon Courses
      </h2>
      <p className="text-gray-600 text-lg">
        Explore our upcoming courses and be the first to enroll!
      </p>

      <div className="mt-10 grid md:grid-cols-3 grid-cols-1 md:gap-8 gap-4">
        {filteredSkillsData.map((skill) => (
          <SkillsCard skill={skill} key={skill.skillId}></SkillsCard>
        ))}
      </div>
    </div>
  );
};

export default ComingCourses;
