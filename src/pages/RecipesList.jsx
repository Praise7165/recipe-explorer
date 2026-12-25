import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router";

function RecipesList({ recipes, setRecipes }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const filteredRecipes = filterRecipes();

  function filterRecipes() {
    if (searchParams.get("cuisine") === null) return recipes;
    else
      return recipes.filter(
        (item) => item.cuisine === searchParams.get("cuisine"),
      );
  }

  const cuisines = recipes?.reduce((acc, item) => {
    const key = item.cuisine;
    if (!acc.includes(key)) return [...acc, key];
    return acc;
  }, []);

  useEffect(() => {
    async function fetchRecipes() {
      try {
        setError("");
        setIsLoading(true);
        const res = await fetch(`https://dummyjson.com/recipes`);

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();

        setRecipes(data.recipes);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRecipes();
  }, [setRecipes]);

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="recipes-list">
      <h4>Cuisine Category</h4>

      {cuisines.length > 0 && (
        <div className="filter-list">
          <Link
            to={`/recipes`}
            className={`filter-link ${searchParams.get("cuisine") === null ? "focused" : ""}`}
          >
            All
          </Link>
          {cuisines.map((item, i) => (
            <Link
              to={`/recipes?cuisine=${item}`}
              className={`filter-link ${searchParams.get("cuisine") === item ? "focused" : ""}`}
              key={i}
            >
              {item}
            </Link>
          ))}
        </div>
      )}

      <h3>Available Recipes</h3>
      <ul>
        {filteredRecipes.map((recipe) => (
          <li key={recipe.id}>
            <Link to={`${recipe.id}`}>{recipe.name}</Link> &bull;{" "}
            <span>{recipe.prepTimeMinutes} mins prep</span> &bull;{" "}
            <span>{recipe.cookTimeMinutes} mins cook</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecipesList;
