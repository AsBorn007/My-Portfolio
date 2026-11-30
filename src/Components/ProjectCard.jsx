import { Link } from "react-router-dom";
import { portfolioData } from "../Data/StaticData.js";

const ProjectedCard = () => {
  const { projects } = portfolioData;
  const { items } = projects;

  return (
    <>
      {items.map(({ id, type, title, description, tags, icon, links }) => (
        <Link
          to={links.live} 
          key={id} 
          className="group flex flex-col overflow-hidden rounded-[17px] border border-[var(--glass-border)] bg-[var(--bg-navy)] transition-all duration-300 hover:border-[var(--teal)] hover:shadow-[0_0_20px_rgba(0,201,167,0.1)]"
        >
          
          {/* TOP PREVIEW AREA */}
          <div className="relative h-[200px] w-full overflow-hidden border-b border-[var(--glass-border)] bg-[#0D1E3A] p-4">
            
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            
            {/* Icon (Top Right) - Image jaisa exact rounded box */}
            <div className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--glass-border)] bg-[var(--bg-deep)] text-[16px] shadow-sm">
              {icon}
            </div>

            {/* Dummy Wireframe Box (Image ke andar jaisa UI hai) */}
            <div className="relative mt-8 h-full w-[95%] rounded-t-lg border border-[var(--glass-border)] border-b-0 bg-[#0A1628] p-3">
               {/* Fake Navbar */}
               <div className="mb-3 flex gap-2">
                 <div className="h-1.5 w-8 rounded-full bg-[var(--glass-border)]"></div>
                 <div className="h-1.5 w-8 rounded-full bg-[var(--glass-border)]"></div>
               </div>
               {/* Fake Content */}
               <div className="flex h-[70%] gap-2">
                 <div className="h-full w-1/3 rounded-md border border-[var(--glass-border)] bg-[var(--glass)]"></div>
                 <div className="h-full w-2/3 rounded-md border border-[var(--glass-border)] bg-[var(--glass)]"></div>
               </div>
            </div>
          </div>

          {/* BOTTOM CONTENT AREA */}
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            
            {/* Type / Category */}
            <span className="mb-2 font-['Space_Grotesk'] text-[9px] font-bold uppercase tracking-[1.5px] text-[var(--silver)]">
              {type}
            </span>
            
            {/* Title */}
            <h3 className="mb-2 font-['Space_Grotesk'] text-[18px] font-bold text-[var(--text-white)] sm:text-[20px]">
              {title}
            </h3>
            
            {/* Description */}
            <p className="mb-5 font-['Space_Grotesk'] text-[12px] leading-[1.6] text-[var(--silver)] sm:text-[13px]">
              {description}
            </p>

            {/* Tags */}
            <div className="mt-auto flex flex-wrap gap-2">
              {tags.map((tag, i) => (
                <span 
                  key={i} 
                  className="rounded-md border border-[var(--glass-border)] bg-[var(--glass)] px-2.5 py-1 font-['Space_Grotesk'] text-[10px] font-medium text-[var(--text-white)] transition-colors hover:bg-[var(--glass-hover)] sm:text-[11px]"
                >
                  {tag}
                </span>
              ))}
            </div>

          </div>
        </Link>
      ))}
    </>
  );
};

export default ProjectedCard;