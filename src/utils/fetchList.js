export async function fetchRecipes() {
  const res = await fetch(`https://dummyjson.com/recipes`);

  if (!res.ok) throw new Error("Failed to fetch");

  const data = await res.json();

  return data.recipes;
}

export async function fetchRecipe(id) {
  const res = await fetch(`https://dummyjson.com/recipes/${id}`);

  if (res.status === 404)
    throw new Response("Recipe Not found", { status: 404 });
  if (!res.ok) throw new Error("Failed to fetch");

  const data = await res.json();

  return data;
}
