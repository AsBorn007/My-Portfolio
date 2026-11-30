
import { Link } from "react-router-dom";
import { portfolioData } from "../Data/StaticData.js";

const Banner = () => {
  const { personal, hero, profileCard } = portfolioData;

  return (
    <section className="mt-5 grid max-w-[1240px] grid-cols-1 items-center gap-12 pb-5 pt-5 lg:grid-cols-2 lg:gap-16">

      {/* LEFT SIDE */}
      <div className="flex flex-col gap-7">

        {/* Availability Badge */}
        <div className="flex w-fit items-center gap-3 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 font-mono text-[11px] tracking-widest text-cyan-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#00D97E]" />
          {hero.badge}
        </div>

        {/* Name */}
        <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-6xl">
          <p>Hey, I'm</p>
          <span className="font-mono text-cyan-400">{""}</span>

          <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            {personal.firstName}
          </span>

          <span className="text-[#C8F0F8]">
            {" "}{personal.lastName}
          </span>

          <span className="font-mono text-cyan-400">{""}</span>

        </h1>

        {/* Role */}
        <h2 className="font-mono text-lg font-medium text-cyan-300">
          <span className="mr-3 text-emerald-400">//</span>
          {hero.role}
        </h2>

        {/* Description */}
        <p className=" max-w-fit text-sm leading-8 text-[#8899BB] sm:text-base">
          {hero.description}
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4">

          {hero.buttons.map((btn, index) => (
            <Link
              key={index}
              href={btn.href}
              className={
                btn.type === "primary"
                  ? "rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-500/40"
                  : "rounded-xl border border-cyan-400/30 px-7 py-3.5 text-sm font-medium text-cyan-300 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400/10"
              }
            >
              {btn.label}
            </Link>
          ))}

        </div>

        {/* Main Stack */}
        <div className="flex flex-wrap items-center gap-3">

          <span className="font-mono text-xs text-[#8899BB]">
            Main stack:
          </span>

          {hero.currentlyWorkingWith.map((tech, index) => (
            <div
              key={index}
              className="rounded-md border border-cyan-400/10 bg-cyan-400/5 px-3 py-2 font-mono text-xs text-cyan-200"
            >
              {tech}
            </div>
          ))}

        </div>

      </div>

      {/* RIGHT SIDE PROFILE CARD */}
      <div className="flex justify-center lg:justify-end">

        <div className="relative w-full max-w-[380px]">

          {/* Floating Cards */}
          {profileCard.floatingCards.map((item, index) => (
            <div
              key={index}
              className={`absolute z-20 rounded-xl border border-cyan-400/20 bg-[#0D1E3A] px-4 py-3 shadow-xl ${
                index === 0
                  ? "left-0 top-10 sm:-left-8"
                  : "right-0 top-40 sm:-right-8"
              }`}
            >
              <p className="text-[9px] tracking-widest text-[#8899BB]">
                {item.label}
              </p>

              <p className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-lg font-bold text-transparent">
                {item.value}
              </p>
            </div>
          ))}

          {/* Profile Card */}
          <div className="relative flex h-[420px] flex-col items-center justify-center gap-7 overflow-hidden rounded-[28px] border border-cyan-400/20 bg-[#0A1628] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">

            {/* Glow Effects */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-[100px]" />

            {/* Profile Image */}
            <div className="relative z-10 flex h-36 w-36 items-center justify-center overflow-hidden rounded-3xl border border-cyan-400/20 bg-cyan-400/5 shadow-[0_0_50px_rgba(0,184,230,0.12)]">

              <img
                src={profileCard.image}
                alt={profileCard.name}
                className="h-full w-full object-cover"
              />

            </div>

            {/* Name & Role */}
            <div className="relative z-10 text-center">

              <h3 className="font-mono text-lg font-bold tracking-wider text-[#C8F0F8]">

                <span className="text-cyan-400">{"{"}</span>

                {profileCard.name.toUpperCase()}

                <span className="text-cyan-400">{"}"}</span>

              </h3>

              <p className="mt-2 text-sm text-[#8899BB]">
                {profileCard.role}
              </p>

            </div>

            {/* Currently Working With */}
            <div className="relative z-10 flex flex-wrap justify-center gap-2 px-5">

              {hero.currentlyWorkingWith.slice(0, 3).map((tech, index) => (
                <span
                  key={index}
                  className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 px-3 py-2 font-mono text-xs text-cyan-200"
                >
                  {tech}
                </span>
              ))}

            </div>

            {/* Availability */}
            <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between rounded-xl border border-cyan-400/15 bg-[#060E1F]/90 px-4 py-3">

              <div>
                <h4 className="text-sm font-bold text-[#C8F0F8]">
                  {profileCard.name}
                </h4>

                <p className="text-[10px] text-[#8899BB]">
                  {profileCard.role}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">

                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

                {personal.availability}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Banner;
