import React from "react";
import Header from "./Components/Header/Header";
import Banner from "./Components/Banner/Banner";
import About from "./Components/About/About";
import Video from "./Components/Video/Video";
import Section1 from "./Components/section1/Section1";
import Horizontal from "./Components/horizential/Horizontal";
import Small_Section from "./Components/small section/Small_Section";
import Section2 from "./Components/Section2/Section2";
import Footer from "./Components/Footer/Footer";

const App = () => {
  return (
    <>
      <Header />
      <Banner />
      <About />
      <Section1 />
      <Video />
      <Horizontal />
      <Small_Section />
      <Section2 />
      <Footer/>
    </>
  );
};

export default App;
