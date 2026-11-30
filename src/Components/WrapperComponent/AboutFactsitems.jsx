import { portfolioData } from "../../Data/StaticData.js";

const AboutFactsitems = () => {
  const { facts } = portfolioData.about;

  return (
    // Gap ko thoda badhaya (gap-2 se gap-3 ya gap-4) taaki boxes ekdam chipke na rahein
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      {facts.map(({ title, description }, index) => (
        <div
          key={index}
          // Min-height badhayi, padding badhayi taaki text saans le sake
          className="flex min-h-[75px] flex-col justify-center rounded-[10px] border border-[rgba(148,163,184,0.15)] bg-[rgba(255,255,255,0.025)] px-4 py-3 transition-all duration-300 hover:border-[rgba(105,227,192,0.4)] hover:bg-[rgba(105,227,192,0.06)] sm:min-h-[85px] lg:min-h-[80px]"
        >
          {/* Title ko 8px se 13px/14px kiya */}
          <span className="mb-1.5 font-['Space_Grotesk'] text-[13px] font-bold text-[#F2F5FB] sm:text-[14px]">
            {title}
          </span>

          {/* Description ko 7px se 12px/13px kiya */}
          <p className="font-['DM_Sans'] text-[11px] leading-[1.6] text-[#94A3B8] sm:text-[12px] lg:text-[13px]">
            {description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AboutFactsitems;