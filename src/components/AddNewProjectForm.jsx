import { useRef } from "react";

export default function AddNewProjectForm({
  onCancelBtnClicked,
  addNewProjectHandler,
}) {
  const formRef = useRef();

  function handleSumit(e) {
    e.preventDefault();

    // Using FormData to grab everything from the form
    const formData = new FormData(formRef.current);
    const data = Object.fromEntries(formData.entries());

    addNewProjectHandler(data);
  }

  return (
    <form ref={formRef} className="mt-4" onSubmit={handleSumit}>
      <label className="text-sm font-bold uppercase text-stone-500">
        Title
      </label>
      <input
        name="title"
        className="mb-4 w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
      />
      <label className="text-sm font-bold uppercase text-stone-500">
        Description
      </label>
      <textarea
        name="description"
        className="mb-4 w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
      />
      <label className="text-sm font-bold uppercase text-stone-500">
        Due Date
      </label>
      <input
        type="date"
        name="date"
        className="mb-4 w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
      />
      <button
        onClick={onCancelBtnClicked}
        className="text-stone-800 hover:text-stone-950"
      >
        Cancel
      </button>
      <button className="ml-3 px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">
        Save
      </button>
    </form>
  );
}
