import React from "react";
import Destinations from "../PageComponents/StudyAbroad/Destinations";
import CountryDetail from "../PageComponents/StudyAbroad/CountryDetail";
import StudyAbroadServices from "../PageComponents/StudyAbroad/StudyAbroadServices";

const StudyAbroad = () => {
  return (
    <div>
      <StudyAbroadServices />
      <CountryDetail />
      <Destinations />
    </div>
  );
};

export default StudyAbroad;
