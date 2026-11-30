import ProjectedCard from "../ProjectCard";
import { portfolioData } from "../../Data/StaticData.js";

const Projects = () => {
  const { projects } = portfolioData;
  const { eyebrow, title, description } = projects;

  return (
    <section id="projects" className="pt-16 sm:pt-20 lg:pt-[100px] flex items-center justify-center">
      {/* Main Container */}
      <div className="flex flex-col w-[calc(100%-0px)] max-w-7xl  items-start gap-8 sm:w-[calc(100%-0px)]  min-[600px]:gap-10 lg:gap-[60px]">
        
        {/* Header Section */}
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end lg:mb-12">
          <div className="max-w-2xl">
            {/* Eyebrow - Theme Accent Color */}
            <span className="mb-3 inline-block font-['Space_Grotesk'] text-[11px] font-bold uppercase tracking-[2px] text-[var(--teal)] sm:text-xs">
              {eyebrow}
            </span>
            
            {/* Title */}
            <h2 className="mb-3 text-[32px] leading-[1.1] tracking-[-1px] text-transparent sm:text-[40px] lg:text-[48px] bg-gradient-to-r from-[#3B82F6] to-[#10B981] bg-clip-text font-bold">
              {title}
            </h2>
            
            {/* Description */}
            <p className="font-['Space_Grotesk'] text-[14px] leading-[1.7] text-[var(--silver)] sm:text-[15px]">
              {description}
            </p>
          </div>

          {/* Right side Button (Image me jo button hai) */}
          <button className="shrink-0 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] px-6 py-2.5 font-['Space_Grotesk'] text-[13px] font-medium text-[var(--text-white)] transition-all duration-300 hover:bg-[var(--glass-hover)]">
            View All Projects
          </button>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          <ProjectedCard />
        </div>

      </div>
    </section>
  );
};

export default Projects;