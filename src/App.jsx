import { useState } from "react";
import SideBar from "./components/SideBar";

import LandingContent from "./components/LandingContent";

function App() {
  const [projects, setProjects] = useState([]);

  return (
    <main className="h-screen flex gap-8">
      <SideBar projects={projects} />
      <LandingContent />
    </main>
  );
}

export default App;
