import { useRef } from "react";
import FormInput from "./FormInput";
import Modal from "./Modal";

export default function NewProject({
  onCancelBtnClicked,
  addNewProjectHandler,
}) {
  const formRef = useRef();
  const modalRef = useRef();

  function handleSumit(e) {
    e.preventDefault();

    // Using FormData to grab everything from the form
    const formData = new FormData(formRef.current);
    const data = Object.fromEntries(formData.entries());

    // Validate form data
    if (
      data.title.trim() === "" ||
      data.description.trim() === "" ||
      data.date.trim() === ""
    ) {
      modalRef.current.open();
      return;
    }

    data["id"] = Math.random();
    addNewProjectHandler(data);
  }

  return (
    <>
      <Modal ref={modalRef} buttonText="Close">
        <h2 className="text-xl font-bold text-stone-700 my-4">Invalid Input</h2>
        <p className="text-stone-600 mb-4">
          Opps, looks like you forgot to enter a value.
        </p>
        <p className="text-stone-600 mb-4">
          Please make sure you provide a valid value for every input field.
        </p>
      </Modal>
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
    </>
  );
}
