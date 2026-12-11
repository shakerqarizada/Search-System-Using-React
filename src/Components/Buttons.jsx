function Button({ onClear }) {
  return (
    <button
      onClick={onClear}
      className="bg-red-500 text-white px-4 py-2 rounded-lg"
    >
      Clear Search
    </button>
  );
}

export default Button;
