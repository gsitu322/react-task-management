import { useRef } from "react";
import FormInput from "./FormInput";

export default function NewProject({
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
    <div className="w-[35rem] mt-16">
      <form ref={formRef} className="mt-4" onSubmit={handleSumit}>
        <FormInput label="Title" name="title" />
        <FormInput label="Description" textarea={true} name="description" />
        <FormInput label="date" type="date" name="date" />

        <div className="flex items-center justify-end gap-4">
          <button
            onClick={onCancelBtnClicked}
            className="text-stone-800 hover:text-stone-950"
          >
            Cancel
          </button>
          <button className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
