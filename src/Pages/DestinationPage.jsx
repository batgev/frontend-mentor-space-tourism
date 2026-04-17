import React, { useState } from "react";
import Header from "../components/Header";

const destinations = [
  {
    name: "Moon",
    image: "/assets/destination/image-moon.png",
    description:
      "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed.",
    distance: "384,400 km",
    travel: "3 days",
  },
  {
    name: "Mars",
    image: "/assets/destination/image-mars.png",
    description:
      "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system.",
    distance: "225 mil. km",
    travel: "9 months",
  },
  {
    name: "Europa",
    image: "/assets/destination/image-europa.png",
    description:
      "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream with a watery surface and icy plains.",
    distance: "628 mil. km",
    travel: "3 years",
  },
  {
    name: "Titan",
    image: "/assets/destination/image-titan.png",
    description:
      "The only moon known to have a dense atmosphere other than Earth, Titan offers a fascinating landscape of ice and methane lakes.",
    distance: "1.6 bil. km",
    travel: "7 years",
  },
];

const DestinationPage = () => {
  const [selected, setSelected] = useState(0);
  const destination = destinations[selected];

  return (
    <div className="min-h-screen bg-[url('/assets/destination/background-destination-mobile.jpg')] md:bg-[url('/assets/destination/background-destination-tablet.jpg')] lg:bg-[url('/assets/destination/background-destination-desktop.jpg')] bg-cover bg-center text-white">
      <Header />
      <main className="mx-auto grid min-h-[calc(100vh-88px)] max-w-[1200px] gap-10 px-6 py-10 md:grid-cols-[1.2fr_0.8fr] md:items-end md:px-8 md:py-16 lg:px-16">
        <section className="flex flex-col items-center text-center md:items-start md:text-left">
          <p className="mb-10 uppercase tracking-[2.7px] text-slate-400">
            <span className="font-bold text-white">01</span> pick your
            destination
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:justify-start">
            {destinations.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelected(index)}
                className={`text-sm uppercase tracking-[2px] transition ${
                  selected === index
                    ? "border-b-2 border-white text-white"
                    : "border-b-2 border-transparent text-slate-400 hover:border-white/60 hover:text-white"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <h1 className="mt-8 text-[5rem] uppercase tracking-[0.1em] text-white md:text-[7rem]">
            {destination.name}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[0.95rem] leading-8 text-slate-300 md:mx-0">
            {destination.description}
          </p>

          <div className="mt-12 grid w-full gap-6 border-t border-white/10 pt-8 text-center text-slate-300 md:grid-cols-2 md:text-left">
            <div>
              <p className="text-xs uppercase tracking-[2px] text-slate-400">
                Avg. distance
              </p>
              <p className="mt-2 text-2xl uppercase text-white">
                {destination.distance}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[2px] text-slate-400">
                Est. travel time
              </p>
              <p className="mt-2 text-2xl uppercase text-white">
                {destination.travel}
              </p>
            </div>
          </div>
        </section>

        <figure className="flex justify-center md:justify-end">
          <img
            src={destination.image}
            alt={destination.name}
            className="h-[220px] w-[220px] object-contain md:h-[420px] md:w-[420px]"
          />
        </figure>
      </main>
    </div>
  );
};

export default DestinationPage;
