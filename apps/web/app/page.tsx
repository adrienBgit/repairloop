import { Category } from "../repositories/categories.js";
import { CategoriesView } from "../components/CategoriesView";

export default function CategoriesPage() {
  return (
    <main>
      <h1>Catégories</h1>
      <CategoriesView initialCategories={[]} />
    </main>
  );
}