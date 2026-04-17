import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { label: "Home", number: "00", path: "/" },
  { label: "Destination", number: "01", path: "/destination" },
  { label: "Crew", number: "02", path: "/crew" },
  { label: "Technology", number: "03", path: "/technology" },
];

const Header = () => {
  const [toggleSidebar, setToggleSideBar] = useState(false);

  return (
    <header className="relative flex items-center justify-between px-5 py-2 md:px-10 lg:px-14 mt-4">
      <div className="flex items-center gap-4">
        <img
          src="/assets/shared/logo.svg"
          alt="Space tourism logo"
          className="h-12 w-12 md:h-14 md:w-14"
        />
        <div className="hidden md:block h-px w-32 bg-white/20" />
      </div>

      <div className="hidden md:flex items-center  border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
        <nav className="flex items-center gap-6">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-full px-4 py-3 text-sm uppercase tracking-[2.7px] transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:text-white"
                }`
              }
            >
              <span className="font-bold text-white">{link.number}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <button
        className="md:hidden"
        type="button"
        onClick={() => setToggleSideBar(true)}
      >
        <img src="/assets/shared/icon-hamburger.svg" alt="Open menu" />
      </button>

      {toggleSidebar && (
        <div className="fixed inset-0 z-30 bg-black/40 px-4 py-6">
          <div className="mx-auto flex h-full max-w-[280px] flex-col justify-start rounded-3xl bg-slate-950/95 p-6 backdrop-blur-xl shadow-2xl">
            <button
              className="flex justify-end"
              type="button"
              onClick={() => setToggleSideBar(false)}
            >
              <img src="/assets/shared/icon-close.svg" alt="Close menu" />
            </button>

            <nav className="mt-8 flex flex-col gap-4">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm uppercase tracking-[2px] transition ${
                      isActive
                        ? "bg-white text-slate-950"
                        : "bg-white/5 text-white hover:bg-white/10"
                    }`
                  }
                  onClick={() => setToggleSideBar(false)}
                >
                  <span className="font-bold">{link.number}</span>
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
