
import { portfolioData } from "../Data/StaticData.js";

const TackStackCards = () => {
  const { techStack } = portfolioData;
  const { groups } = techStack;
  console.log(groups);

  return (
    <div className="flex flex-col gap-3">
      {groups.map(({ id, icon, title, skills }) => (
        <div
          key={id}
          className="group flex items-center gap-4 rounded-xl border border-slate-700/70 bg-slate-900/60 p-4 transition-all duration-300 hover:border-teal-400/40 hover:bg-slate-900"
        >
          <div className="flex h-14 w-14 shrink-0 items-start justify-center border-r border-slate-700 pr-4 text-2xl text-teal-400">
            {icon}
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-1">
              <span className="text-base font-semibold text-slate-100">
                <span className="ml-0">{title}</span>
              </span> 
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.map((skillsitems, i) => (
                <span
                  key={i}
                  className="rounded-md border border-slate-700/80 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-teal-400/50 hover:text-teal-300"
                >
                  {skillsitems}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TackStackCards;
