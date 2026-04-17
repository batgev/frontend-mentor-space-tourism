import React, { useState } from "react";
import Header from "../components/Header";

const technologies = [
  {
    title: "Launch vehicle",
    name: "SPACE LAUNCH 101",
    description:
      "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
    imagePortrait: "/assets/technology/image-launch-vehicle-portrait.jpg",
    imageLandscape: "/assets/technology/image-launch-vehicle-landscape.jpg",
  },
  {
    title: "Spaceport",
    name: "SPACE LAUNCH 101",
    description:
      "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth's rotation for launch.",
    imagePortrait: "/assets/technology/image-spaceport-portrait.jpg",
    imageLandscape: "/assets/technology/image-spaceport-landscape.jpg",
  },
  {
    title: "Space capsule",
    name: "SPACE LAUNCH 101",
    description:
      "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
    imagePortrait: "/assets/technology/image-space-capsule-portrait.jpg",
    imageLandscape: "/assets/technology/image-space-capsule-landscape.jpg",
  },
];

const Technologies = () => {
  const [active, setActive] = useState(0);
  const tech = technologies[active];

  return (
    <div className="min-h-screen bg-[url('/assets/technology/background-technology-mobile.jpg')] md:bg-[url('/assets/technology/background-technology-tablet.jpg')] lg:bg-[url('/assets/technology/background-technology-desktop.jpg')] bg-cover bg-center text-white">
      <Header />
      <main className="mx-auto grid min-h-[calc(100vh-88px)] max-w-[1400px] gap-10 px-6 py-10 md:grid-cols-[0.6fr_0.4fr] md:items-end md:py-16 lg:gap-16 lg:px-16">
        <section className="flex flex-col items-center gap-10 text-center md:items-start md:text-left">
          <div className="max-w-xl">
            <p className="uppercase tracking-[2.7px] text-slate-300">
              <span className="font-bold text-white">03</span> space launch 101
            </p>
          </div>

          <div className="grid w-full gap-10 md:grid-cols-[auto_1fr] md:items-start md:gap-20">
            <div className="flex gap-4 md:flex-col md:gap-6">
              {technologies.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`grid h-14 w-14 place-items-center rounded-full border border-white/25 text-lg font-semibold uppercase transition ${
                    active === index
                      ? "bg-white text-slate-950"
                      : "text-white/70 hover:bg-white/10"
                  }`}
                >
                  <span>{index + 1}</span>
                </button>
              ))}
            </div>

            <div className="max-w-xl space-y-6">
              <p className="text-sm uppercase tracking-[2px] text-slate-400">
                The terminology...
              </p>
              <h1 className="text-5xl uppercase tracking-[0.2em] text-white md:text-[3rem] lg:text-[4rem]">
                {tech.title}
              </h1>
              <p className="text-[0.95rem] leading-8 text-slate-300 md:text-base lg:text-lg">
                {tech.description}
              </p>
            </div>
          </div>
        </section>

        <figure className="flex justify-center md:justify-end lg:items-end">
          <picture className="w-full">
            <source media="(min-width: 768px)" srcSet={tech.imagePortrait} />
            <img
              src={tech.imageLandscape}
              alt={tech.title}
              className="w-full object-contain"
            />
          </picture>
        </figure>
      </main>
    </div>
  );
};

export default Technologies;
