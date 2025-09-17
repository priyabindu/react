import { useState } from "react";
import Widget from "./Widget";
import AddWidgetForm from "./AddWidgetForm";

export default function Category({ category }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="p-4 border rounded-lg shadow-md bg-gray-100">
      <h2 className="text-xl font-bold mb-2">{category.name}</h2>
      <div className="grid gap-3">
        {category.widgets.map(widget => (
          <Widget key={widget.id} categoryId={category.id} widget={widget} />
        ))}
      </div>
      {showForm ? (
        <AddWidgetForm categoryId={category.id} onClose={() => setShowForm(false)} />
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="mt-3 bg-green-500 text-white py-1 px-3 rounded"
        >
          + Add Widget
        </button>
      )}
    </div>
  );
}
