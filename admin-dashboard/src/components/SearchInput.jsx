import { useState, useEffect } from "react";

export const SearchInput = ({
  placeholder = "Search...",
  onSearch,
  delay = 400,
}) => {
  const [input, setInput] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(input);
    }, delay);

    return () => clearTimeout(timeout);
  }, [input, onSearch, delay]);

  return (
    <div>
      <input
        type="text"
        value={input}
        placeholder={placeholder}
        onChange={(e) => setInput(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button onClick={() => setInput("")}>clear</button>
    </div>
  );
};
