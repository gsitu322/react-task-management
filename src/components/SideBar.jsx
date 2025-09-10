import Button from "./Button";

export default function SideBar({
  onCreateNewProjectBtnClicked,
  onViewProjectBtnClicked,
  projectState,
  selectedProjectId,
}) {
  const projectList = projectState.projects.map((projectDetails) => {
    let cssClass =
      "w-full text-left px-2 py-1 rounded-sm my-1 hover:text-stone-200 hover:bg-stone-800";

    if (selectedProjectId === projectDetails.id) {
      cssClass += " bg-stone-800 text-stone-200";
    } else {
      cssClass += " text-stone-400";
    }

    return (
      <div className="mt-3" key={projectDetails.id}>
        <button
          onClick={() => onViewProjectBtnClicked(projectDetails.id)}
          className={cssClass}
        >
          {projectDetails.title}
        </button>
      </div>
    );
  });

  return (
    <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
      <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">
        Your Projects
      </h2>
      <Button onClick={onCreateNewProjectBtnClicked}>+ Add Project</Button>
      {projectList}
    </aside>
  );
}
