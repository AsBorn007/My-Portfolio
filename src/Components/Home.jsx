
import Banner from "./Banner";
import Contact from "./Contact";
import About from "./Sections/About";
import Projects from "./Sections/Projects";
import TechStack from "./Sections/TechStack";
import WrapperComponent from "./WrapperComponent/WrapperComponent";

const Home = () => {
  return (
    <div>
      <WrapperComponent>
        <Banner/>
        <About/>
        <Projects/> 
        <TechStack/>
        <Contact/>
      </WrapperComponent>
    </div>
  );
};

export default Home;
