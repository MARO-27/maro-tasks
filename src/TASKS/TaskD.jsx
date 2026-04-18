import { useState } from "react";

export default function TaskD() {
  const [search, setSearch] = useState("");

  const items = [
    "Mohamed",
    "osama",
    "yasser",
    "ramadan",
    "samir",
    "abdo",
    "Youssef",
    "mohaned",
    "marwan",
    "omar",
    "khaled",
  ];

  const filtered = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Task D</h2>

      <input
        placeholder="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filtered.length > 0 ? (
          filtered.map((item) => <li key={item}>{item}</li>)
        ) : (
          <li>No results found</li>
        )}
      </ul>
    </div>
  );
}

