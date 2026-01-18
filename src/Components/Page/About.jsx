import React from "react";
import AboutTopsection from "../PageComponents/About/AboutTopSection";
import MissionVisionSection from "../PageComponents/About/MissionVisionSection";
import StudentTestinomial from "../PageComponents/About/StudentTestinomials";
import Team from "../PageComponents/About/Team";

const About = () => {
  return (
    <div>
      <AboutTopsection />
      <MissionVisionSection />
      <StudentTestinomial />
      <Team />
    </div>
  );
};

export default About;
