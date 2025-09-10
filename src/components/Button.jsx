export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="mb-6 px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
    >
      {children}
    </button>
  );
}
