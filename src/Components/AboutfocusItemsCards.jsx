import { portfolioData } from "../Data/StaticData.js";

const AboutfocusItemsCards = () => {
  const { focusItems } = portfolioData.about;

  return (
    // Gap thoda badhaya taaki cards ek dusre se chipke na rahein
    <div className="flex flex-col gap-3 sm:gap-4">
      {focusItems.map(({ icon, title, description }, index) => (
        <div
          key={index}
          // Padding badhayi aur hover effects ko same rakha
          className="flex items-start gap-4 rounded-[10px] border border-[rgba(148,163,184,0.15)] bg-[rgba(255,255,255,0.025)] p-4 transition-all duration-300 hover:-translate-y-[2px] hover:border-[rgba(105,227,192,0.3)] hover:bg-[rgba(105,227,192,0.05)] sm:p-5"
        >
          {/* ICON - Size 17px se badha kar 36px/40px kiya */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[rgba(105,227,192,0.09)] font-['Space_Grotesk'] text-[16px] font-bold text-[#69E3C0] sm:h-10 sm:w-10 sm:text-[18px]">
            {icon}
          </div>

          {/* CONTENT */}
          <div className="min-w-0 flex-1">
            {/* TITLE - 8px se badha kar 15px/16px kiya */}
            <span className="mb-1.5 block font-['Space_Grotesk'] text-[14px] font-bold leading-[1.5] text-[#F2F5FB] sm:text-[15px] lg:text-[16px]">
              {title}
            </span>

            {/* DESCRIPTION - 7px se badha kar 12px/14px kiya */}
            <p className="font-['DM_Sans'] text-[12px] leading-[1.6] text-[#AAB7CB] sm:text-[12px] lg:text-[12px]">
              {description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AboutfocusItemsCards;