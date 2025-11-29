import React from "react";
import PopularSkills from "../components/main/PopularSkills";
import TopProviders from "../components/main/TopProviders";
import ComingCourses from "../components/main/ComingCourses";
import Banner from "../components/header/Banner";
import ReviewCards from "../components/ReviewCards";
import ContactPage from "../pages/ContactPage";
import HowItWorks from "../components/HowItWorks";

const Home = () => {
  return (
    <div className="">
      <Banner></Banner>
      <ReviewCards></ReviewCards>
      <PopularSkills></PopularSkills>
      <TopProviders></TopProviders>
      <ComingCourses></ComingCourses>
      <HowItWorks></HowItWorks>
      <ContactPage></ContactPage>
    </div>
  );
};

export default Home;
