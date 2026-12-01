
import { portfolioData } from "../../Data/StaticData.js"
import TackStackCards from "../TackStackCards.jsx"

const TechStack = () => {
     const { techStack } = portfolioData; 
  const {eyebrow, title , description } = techStack;
  return (
    <div className=" px-5 py-10 text-white sm:px-8 lg:pt-25">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.65fr] lg:gap-16">

          <div className="lg:sticky lg:top-28">
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-teal-400">
              <span className="h-px w-10 bg-teal-400"></span>
              {eyebrow}
            </span>
            <h2 className="mb-6 text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">{title}</h2>
            <p className="max-w-md text-sm leading-7 text-slate-400 sm:text-base">{description}</p>
        </div>

        <div>
            <TackStackCards/>
        </div>

      </div>
    </div>
  )
}

export default TechStack
