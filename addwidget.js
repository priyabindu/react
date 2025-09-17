import { useState } from "react";
import { useDispatch } from "react-redux";
import { addWidget } from "../store/dashboardSlice";

export default function AddWidgetForm({ categoryId, onClose }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    dispatch(addWidget({ categoryId, widget: { title, text } }));
    setTitle("");
    setText("");
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 p-3 border rounded-md bg-gray-50">
      <input
        className="border p-2"
        placeholder="Widget Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="border p-2"
        placeholder="Widget Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="bg-blue-500 text-white py-1 px-3 rounded">Add Widget</button>
    </form>
  );
}
