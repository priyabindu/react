import { useSelector } from "react-redux";
import Category from "./Category";

export default function Dashboard() {
  const categories = useSelector(state => state.dashboard.categories);

  return (
    <div className="grid gap-6 p-6">
      {categories.map(category => (
        <Category key={category.id} category={category} />
      ))}
    </div>
  );
}
