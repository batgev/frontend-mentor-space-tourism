import React, { useState } from "react";
import Header from "../components/Header";

const crewMembers = [
  {
    role: "Commander",
    name: "Douglas Hurley",
    image: "/assets/crew/image-douglas-hurley.png",
    bio: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
  },
  {
    role: "Mission Specialist",
    name: "Mark Shuttleworth",
    image: "/assets/crew/image-mark-shuttleworth.png",
    bio: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind Ubuntu. He became the first South African to travel to space as a space tourist.",
  },
  {
    role: "Pilot",
    name: "Victor Glover",
    image: "/assets/crew/image-victor-glover.png",
    bio: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy and a graduate of the U.S. Naval Academy.",
  },
  {
    role: "Flight Engineer",
    name: "Anousheh Ansari",
    image: "/assets/crew/image-anousheh-ansari.png",
    bio: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. She was the first female private space explorer and the first astronaut of Iranian descent.",
  },
];

const Crew = () => {
  const [active, setActive] = useState(0);
  const crew = crewMembers[active];

  return (
    <div className="min-h-screen bg-[url('/assets/crew/background-crew-mobile.jpg')] md:bg-[url('/assets/crew/background-crew-tablet.jpg')] lg:bg-[url('/assets/crew/background-crew-desktop.jpg')] bg-cover bg-center text-white">
      <Header />
      <main className="mx-auto grid min-h-[calc(100vh-88px)] max-w-[1200px] gap-10 px-6 py-10 text-center md:grid-cols-[0.95fr_1.05fr] md:items-end md:text-left md:px-8 md:py-16 lg:px-16">
        <section className="flex flex-col items-center gap-8 md:items-start md:justify-center lg:gap-10">
          <p className="uppercase tracking-[2.7px] text-slate-300">
            <span className="font-bold text-white">02</span> meet your crew
          </p>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[2px] text-slate-400">
              {crew.role}
            </p>
            <h1 className="text-4xl uppercase tracking-[0.08em] text-white md:text-5xl">
              {crew.name}
            </h1>
            <p className="max-w-xl text-[0.96rem] leading-7 text-slate-300">
              {crew.bio}
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 md:justify-start">
            {crewMembers.map((member, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Select ${member.name}`}
                onClick={() => setActive(index)}
                className={`h-3 w-3 rounded-full transition ${
                  active === index
                    ? "bg-white"
                    : "bg-white/25 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </section>

        <figure className="flex justify-center md:justify-end">
          <img
            src={crew.image}
            alt={crew.name}
            className="h-[320px] w-[320px] object-contain md:h-[520px] md:w-[520px]"
          />
        </figure>
      </main>
    </div>
  );
};

export default Crew;
