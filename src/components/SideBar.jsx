import Button from "./Button";

export default function SideBar({
  onCreateNewProjectBtnClicked,
  viewProjectHandler,
  projectState,
}) {
  const projectList = projectState.projects.map((projectDetails, index) => {
    return (
      <div className="mb-4" key={index}>
        <button
          onClick={() => viewProjectHandler(index)}
          className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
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
