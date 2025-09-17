import { useDispatch } from "react-redux";
import { removeWidget } from "../store/dashboardSlice";

export default function Widget({ categoryId, widget }) {
  const dispatch = useDispatch();

  return (
    <div className="p-3 border rounded-md shadow-md bg-white flex justify-between items-center">
      <div>
        <h3 className="font-bold">{widget.title}</h3>
        <p>{widget.text}</p>
      </div>
      <button
        className="text-red-500 font-bold"
        onClick={() => dispatch(removeWidget({ categoryId, widgetId: widget.id }))}
      >
        ✕
      </button>
    </div>
  );
}
