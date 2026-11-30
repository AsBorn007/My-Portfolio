import { Outlet } from "react-router-dom"
import Header from "../Components/Header"
import Footer from "../Components/Footer"

const Layout = ({children}) => {
  return (
    <div>
        <Header/>
        <Outlet>{children}</Outlet>
        <Footer/>
    </div>
  )
}

export default Layout
