import { useState } from "react";
import SideBar from "./components/SideBar";

import LandingContent from "./components/LandingContent";
import NewProject from "./components/NewProject";

function App() {
  const [projectState, setProjectState] = useState({
    selectedProjectId: undefined,
    projects: [],
  });

  function handleAddNewProjectBtnClicked() {
    setProjectState((prevProjectState) => {
      return {
        selectedProjectId: null,
        projects: prevProjectState.projects,
      };
    });
  }

  function handleCancelNewProjectBtnClicked() {
    setProjectState((prevProjectState) => {
      return {
        ...prevProjectState,
        selectedProjectId: undefined,
      };
    });
  }

  function addNewProjectHandler(projectData) {
    setProjectState((prevProjectState) => {
      console.log([...prevProjectState.projects, projectData]);

      return {
        selectedProjectId: null,
        projects: [...prevProjectState.projects, projectData],
      };
    });
  }

  let content;

  if (projectState.selectedProjectId === null) {
    content = (
      <NewProject
        onCancelBtnClicked={handleCancelNewProjectBtnClicked}
        addNewProjectHandler={addNewProjectHandler}
      />
    );
  } else if (projectState.selectedProjectId === undefined) {
    content = (
      <LandingContent
        onCreateNewProjectBtnClicked={handleAddNewProjectBtnClicked}
      />
    );
  } else {
    content = <div>Show the proejct details</div>;
  }

  return (
    <main className="h-screen flex gap-8">
      <SideBar
        projectState={projectState}
        onCreateNewProjectBtnClicked={handleAddNewProjectBtnClicked}
      />
      {content}
    </main>
  );
}

export default App;
