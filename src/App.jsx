import { useState } from "react";
import SideBar from "./components/SideBar";

import LandingContent from "./components/LandingContent";
import NewProject from "./components/NewProject";

function App() {
  const [projects, setProjects] = useState([]);
  const [isAddingNewProject, setIsAddingNewProject] = useState(false);
  const [viewProjectId, setViewProjectId] = useState(null);

  function handleAddNewProjectBtnClicked() {
    console.log("Clickinggg");
    setIsAddingNewProject((prevState) => true);
  }

  function handleCancelNewProjectBtnClicked() {
    setIsAddingNewProject(false);
  }

  function addNewProjectHandler(projectData) {
    setProjects((prevProjects) => [...prevProjects, projectData]);
  }

  function viewProjectHandler(id) {
    setViewProjectId(id);
  }

  return (
    <main className="h-screen flex gap-8">
      <SideBar
        projects={projects}
        onCreateNewProjectBtnClicked={handleAddNewProjectBtnClicked}
      />
      {!isAddingNewProject ? (
        <LandingContent
          onCreateNewProjectBtnClicked={handleAddNewProjectBtnClicked}
        />
      ) : (
        <NewProject
          onCancelBtnClicked={handleCancelNewProjectBtnClicked}
          addNewProjectHandler={addNewProjectHandler}
        />
      )}
    </main>
  );
}

export default App;
