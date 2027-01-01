const URL = "https://dummyjson.com/recipes";

export async function fetchRecipes() {
  const res = await fetch(URL);

  if (!res.ok) throw new Error("Failed to fetch");

  const data = await res.json();

  return data.recipes;
}

export async function fetchRecipe(id) {
  const res = await fetch(`${URL}/${id}`);

  if (res.status === 404)
    throw new Response("Recipe Not found", { status: 404 });
  if (!res.ok) throw new Error("Failed to fetch");

  const data = await res.json();

  return data;
}

export async function createRecipe(recipe) {
  try {
    const res = await fetch(`${URL}/add`, {
      method: "POST",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify(recipe),
    });

    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

    const data = await res.json();

    console.log("Created:", data);
  } catch {
    throw Error("Failed creating a recipe");
  }
}
