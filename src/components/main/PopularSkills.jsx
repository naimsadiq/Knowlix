import { useContext } from "react";
import SkillsCard from "../SkillsCard";
import { AuthContext } from "../../context/AuthContext";

const PopularSkills = () => {
  const { skillsData } = useContext(AuthContext);
  const filteredSkillsData = skillsData.filter(
    (skill) => skill.isUpcoming === false
  );
  return (
    <section id="skills" className="mt-20 md:max-w-9/12 mx-auto px-3 md:px-0">
      <h1 className="text-2xl font-semibold">Popular Skills</h1>

      <div className="mt-10 grid md:grid-cols-3 grid-cols-1 gap-3 md:gap-8">
        {filteredSkillsData.map((skill) => (
          <SkillsCard key={skill.skillId} skill={skill}></SkillsCard>
        ))}
      </div>
    </section>
  );
};

export default PopularSkills;
