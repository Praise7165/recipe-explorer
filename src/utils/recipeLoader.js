import { fetchRecipe } from "../utils/fetchList";

export async function recipeLoader({ params }) {
  const recipe = await fetchRecipe(params.id);
  return recipe;
}
