import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Blog } from "./pages/Blog";
import { Home } from "./pages/Home";
import { Resume } from "./pages/Resume";
import { SnakeASIC } from "./pages/SnakeASIC";
import { DesignCompetition } from "./pages/DesignCompetition";
import { OTADesign } from "./pages/OTADesign";
import { Projects } from "./pages/Projects";

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path = "/" index element={<Home />}/>
        <Route path="/projects" element = {<Projects />} />
        <Route path="/blog" element = {<Blog/>} />
        <Route path="/resume" element = {<Resume/>} />
        <Route path="/snakeasic" element = {<SnakeASIC />} />
        <Route path="/addercomp" element = {<DesignCompetition />} />
        <Route path="/otadesign" element = {<OTADesign />} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
