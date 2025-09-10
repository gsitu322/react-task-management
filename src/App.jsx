import { useState } from "react";
import SideBar from "./components/SideBar";

import LandingContent from "./components/LandingContent";
import NewProject from "./components/NewProject";
import ViewProject from "./components/ViewProject";

function App() {
  const [projectState, setProjectState] = useState({
    selectedProjectId: undefined,
    projects: [],
    tasks: [],
  });

  function handleAddTask(text) {
    setProjectState((prevProjectState) => {
      const taskId = Math.random();
      const newTask = {
        text: text,
        projectId: selectedProjectId,
        id: taskId,
      };

      return {
        ...prevProjectState,
        tasks: [...prevProjectState.tasks, newTask],
      };
    });
  }

  function handleDeleteTask() {}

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
        projects: prevProjectState.projects.filter(
          (project) => project.id !== id
        ),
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
    const selectedProject = projectState.projects.find(
      (project) => project.id === projectState.selectedProjectId
    );

    content = (
      <ViewProject
        project={selectedProject}
        onDelete={handleDeleteBtnClicked}
        onAddTask={handleAddTask}
        onDeleteTask={handleDeleteTask}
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
