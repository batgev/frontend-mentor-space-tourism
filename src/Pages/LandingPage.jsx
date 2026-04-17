import React from "react";
import Header from "../components/Header";

const LandingPage = () => {
  return (
    <div className="flex flex-col text-white bg-[url('/assets/home/background-home-mobile.jpg')] md:bg-[url('/assets/home/background-home-desktop.jpg')] pt-4 md:pt-8 overflow-auto h-screen md:w-screen bg-no-repeat bg-cover">
      <Header />
      <div className="flex-1 flex md:flex-row flex-col items-center justify-center gap-8 md:gap-0 md:items-center md:justify-around ">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-xl">SO,YOU WANT TO TRAVEL TO</span>
          <span className="text-8xl md:text-[9rem]">SPACE</span>
          <span className="max-w-[40rem] text-center md:text-left leading-loose mt-8">
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </span>
        </div>
        <div className="flex justify-center items-center bg-white rounded-full w-48 h-48">
          <span className="text-3xl text-gray-700">EXPLORE</span>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
