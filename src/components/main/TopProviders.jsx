import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import TopRatedProviders from "./TopRatedProviders";

const TopProviders = () => {
  const { skillsData } = useContext(AuthContext);
  const fiterTopProviders = skillsData
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);
  return (
    <section className="mt-20 py-6 bg-linear-to-b from-purple-50 via-white to-purple-50 px-3 md:px-0">
      <div className="md:max-w-9/12 mx-auto">
        <h3 className="text-xl font-semibold">Top Rated Providers</h3>

        <div className="mt-10 grid md:grid-cols-4 grid-cols-1 gap-4">
          {fiterTopProviders.map((skill) => (
            <TopRatedProviders
              key={skill.skillId}
              skill={skill}
            ></TopRatedProviders>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopProviders;
