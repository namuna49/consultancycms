import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Components/Page/Home";
import About from "./Components/Page/About";
import Layout from "./Components/Hoc/Layout";
import BannerSection from "./Components/PageComponents/Home/BannerSection";
import IntroSection from "./Components/PageComponents/Home/Intro";
import PopularCourses from "./Components/Page/PopularCourses";
import EditPopularCourse from "./Components/PageComponents/PopularCourses/EditPopularCourse";
import ViewPopularCourse from "./Components/PageComponents/PopularCourses/ViewPopularCourse";
import AddPopularCourse from "./Components/PageComponents/PopularCourses/AddPopularCourse";
import Blog from "./Components/Page/Blog";
import Services from "./Components/Page/Services";
import StudyAbroad from "./Components/Page/StudyAbroad";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        <Route path="/admin/home/banner" element={<BannerSection />} />
        <Route path="/admin/home/intro" element={<IntroSection />} />

        <Route path="/about" element={<About />} />

        <Route path="/courses" element={<PopularCourses />} />
        <Route path="addpopularcourse" element={<AddPopularCourse />} />
        <Route path="edit/popularcourse/:id" element={<EditPopularCourse />} />
        <Route path="view/popularcourse/:id" element={<ViewPopularCourse />} />

        <Route path="/services" element={<Services />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/studyabroad" element={<StudyAbroad />} />
      </Route>
    </Routes>
  );
}

export default App;
