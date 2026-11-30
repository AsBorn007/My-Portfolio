
import { Link } from "react-router-dom"
import Navbar from "./Navbar"
import WrapperComponent from "./WrapperComponent/WrapperComponent"

const Header = () => {
  return (
    <header className="w-full bg-[var(--bg-black)]">
      <WrapperComponent className="mx-auto flex h-[64px] max-w-[1400px] items-center justify-between px-6 md:px-12">

        {/* Logo */}
        <Link to={"/"} className="text-xl font-bold tracking-wide whitespace-nowrap">
          <span className="text-[var(--bracket-cyan)]">{"{"}</span>
          <span className="text-[var(--cyan-blue)]">
            Praveen
          </span>
          <span className="ml-2 text-[var(--text-white)]">
            Rajput
          </span>
          <span className="text-[var(--bracket-cyan)]">{"}"}</span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:block">
          <Navbar />
        </div>

        {/* Hire Me Button */}
        <a
          href="/contact"
          className="rounded-lg bg-[var(--grad-btn)] px-6 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(0,201,167,0.3)]"
        >
          Hire Me →
        </a>

      </WrapperComponent>
    </header>
  )
}

export default Header
