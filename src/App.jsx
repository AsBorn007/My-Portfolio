

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout'
import Home from './Components/Home'
import Contact from './Components/Contact'
import About from './Components/Sections/About'
import Projects from './Components/Sections/Projects'
import TechStack from './Components/Sections/TechStack'

  const App = () => {
  const router  = createBrowserRouter([
    {
      element:<Layout/>,
      path:"/",
      children: [
        {
          element: <Home/>,
          index: true
        },
        {
          element: <About/>,
          path: "about",
        },
        {
          element: <Projects/>,
          path: "projects",
        },
        {
          element: <TechStack/>,
          path: "stack",
        },
        {
          element: <Contact/>,
          path: "contact",
        },
      ]
    }
  ])
  return (
    <RouterProvider router={router}/>
  )
}

export {
  App
}