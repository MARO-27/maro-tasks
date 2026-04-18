import { useState, useEffect } from "react";

export default function TaskB() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (text.length < 10) setStatus("Too short");
    else if (text.length <= 20) setStatus("Good");
    else setStatus("Too long");
  }, [text]);

  return (
    <div>
      <h2>Task B</h2>

      <input
        value={text}
        onChange={(e) => {
          if (e.target.value.length <= 30)
            setText(e.target.value);
        }}
      />

      <p>Characters: {text.length}</p>
      <p>Status: {status}</p>
    </div>
  );
}
