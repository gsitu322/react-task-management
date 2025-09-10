import { useState } from "react";
import SideBar from "./components/SideBar";

import LandingContent from "./components/LandingContent";
import NewProject from "./components/NewProject";
import ViewProject from "./components/ViewProject";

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
      return {
        selectedProjectId: undefined,
        projects: [...prevProjectState.projects, projectData],
      };
    });
  }

  function handleViewProjectBtnHandler(id) {
    setProjectState((prevProjectState) => {
      return {
        ...prevProjectState,
        selectedProjectId: id,
      };
    });
  }

  function handleDeleteBtnClicked(id) {
    setProjectState((prevProjectState) => {
      return {
        selectedProjectId: undefined,
        projects: prevProjectState.projects.splice(id, 1),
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
    content = (
      <ViewProject
        project={projectState.projects[projectState.selectedProjectId]}
        selectedProjectId={projectState.selectedProjectId}
        onDelete={handleDeleteBtnClicked}
      />
    );
  }

  return (
    <main className="h-screen flex gap-8">
      <SideBar
        projectState={projectState}
        onCreateNewProjectBtnClicked={handleAddNewProjectBtnClicked}
        onViewProjectBtnClicked={handleViewProjectBtnHandler}
        selectedProjectId={projectState.selectedProjectId}
      />
      {content}
    </main>
  );
}

export default App;
