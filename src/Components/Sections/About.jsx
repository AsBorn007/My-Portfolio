import { portfolioData } from "../../Data/StaticData.js";
import AboutfocusItemsCards from "../AboutfocusItemsCards.jsx";
import AboutFactsitems from "../WrapperComponent/AboutFactsitems.jsx";

const About = () => {
  const { about } = portfolioData;
  const { eyebrow, title, paragraphs, sideTitle, note } = about;

  return (
    <section className="pt-16 sm:pt-20 lg:pt-[100px] flex items-center justify-center">
      
      {/* Grid container - items-start zaroori hai sticky ke liye */}
      <div className="grid w-[calc(100%-0px)] max-w-7xl grid-cols-1 items-start gap-8 sm:w-[calc(100%-0px)] min-[600px]:grid-cols-2 min-[600px]:gap-10 lg:gap-[60px]">

        {/* LEFT COLUMN - Yahan Sticky laga diya hai */}
        <div className="min-w-0 min-[600px]:sticky min-[600px]:top-24">
          {/* Note: top-24 (96px) se ye header ke niche fix rahega. Agar aapka navbar chhota/bada hai toh isko adjust kar lena (jaise top-20 ya top-28) */}

          {/* Eyebrow text */}
          <span className="mb-4 inline-block font-['Space_Grotesk'] text-xs font-bold uppercase tracking-[2px] text-[#69E3C0] sm:text-sm">
            {eyebrow}
          </span>

          {/* MAIN HEADING - Desktop par 60px */}
          <h2 className="mb-6 text-[40px] font-bold leading-[1.1] tracking-[-2px] text-[#F2F5FB] sm:text-[50px] lg:text-[60px] font-sans">
            {title.firstLine}
            <br />
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#10B981] bg-clip-text text-transparent">
              {title.secondLine}
            </span>
          </h2>

          {/* PARAGRAPHS - 16px fixed size as requested */}
          <div className="mb-8 flex flex-col gap-5">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-['DM_Sans'] text-[14px] leading-[1.7] text-[#AAB7CB]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* FACT CARDS */}
          <AboutFactsitems />

          {/* BOTTOM NOTE */}
          <div className="mt-6 border-l-2 border-[#69E3C0] bg-[rgba(105,227,192,0.035)] px-5 py-4 text-[12px] leading-[1.7] text-[#C7D3E3] lg:text-[12px]">
            {note}
          </div>

        </div>

        {/* RIGHT COLUMN - Yeh normal scroll hoga */}
        <div className="min-w-0">

          <div className="rounded-[16px] border border-[rgba(148,163,184,0.15)] bg-[#101827] p-6 sm:p-8">

            <h3 className="mb-6 font-['Space_Grotesk'] text-[14px] font-semibold text-[#94A3B8] lg:text-[16px]">
              {sideTitle}
            </h3>

            <AboutfocusItemsCards />

          </div>

        </div>

      </div>
            
    </section>
  );
};

export default About;