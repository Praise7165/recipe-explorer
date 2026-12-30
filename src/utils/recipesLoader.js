import { fetchRecipes } from "../utils/fetchList";

export async function recipesLoader() {
  const recipes = await fetchRecipes();

  const cuisines = recipes.reduce((acc, item) => {
    const key = item.cuisine;
    if (!acc.includes(key)) return [...acc, key];
    return acc;
  }, []);

  return { recipes, cuisines };
}
