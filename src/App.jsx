import { useState } from "react";
import SideBar from "./components/SideBar";

import LandingContent from "./components/LandingContent";
import AddNewProjectForm from "./components/AddNewProjectForm";

function App() {
  const [projects, setProjects] = useState([]);
  const [isAddingNewProject, setIsAddingNewProject] = useState(false);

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
        <AddNewProjectForm
          onCancelBtnClicked={handleCancelNewProjectBtnClicked}
          addNewProjectHandler={addNewProjectHandler}
        />
      )}
    </main>
  );
}

export default App;
