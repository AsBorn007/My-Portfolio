
import { NavLink } from "react-router-dom"

const Navbar = () => {
  const NavItems = [
    { menuItem: "Home", meneURL: "/" },
    { menuItem: "About", meneURL: "/about" },
    { menuItem: "Projects", meneURL: "/projects" },
    { menuItem: "Stack", meneURL: "/stack" },
    { menuItem: "Contact", meneURL: "/contact" }
  ]

  return (
    <nav>
      <ul className="flex items-center gap-8">
        {NavItems.map(({ menuItem, meneURL }) => (
          <li key={meneURL}>
            <NavLink
              to={meneURL}
              className={({ isActive }) =>
                `text-sm transition-colors font-bold uppercase  duration-300 hover:text-[var(--text-cyan)] ${
                  isActive
                    ? "text-[var(--text-cyan)]"
                    : "text-[var(--silver)]"
                }`
              }
            >
              {menuItem}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
