import {
  Link,
  useSearchParams,
  useLoaderData,
  useNavigate,
} from "react-router";
import { fetchRecipes } from "../utils/fetchList";

function RecipesList() {
  const { recipes, cuisines } = useLoaderData();
  const [searchParams] = useSearchParams();
  const filteredRecipes = filterRecipes();
  const navigate = useNavigate();

  const cuisineFound = cuisines.includes(searchParams.get("cuisine"));

  function filterRecipes() {
    if (searchParams.get("cuisine") === null) return recipes;
    else
      return recipes.filter(
        (item) => item.cuisine === searchParams.get("cuisine"),
      );
  }

  // if (error) return <p>{error}</p>;

  return (
    <div className="recipes-list">
      <h4>Cuisine Category</h4>

      {cuisines.length > 0 && (
        <div className="filter-list">
          <Link
            to={`/recipes`}
            replace
            className={`filter-link ${searchParams.get("cuisine") === null ? "focused" : ""}`}
          >
            All
          </Link>
          {cuisines.map((item) => (
            <Link
              to={`/recipes?cuisine=${item}`}
              replace
              className={`filter-link ${searchParams.get("cuisine") === item ? "focused" : ""}`}
              key={item}
            >
              {item}
            </Link>
          ))}
        </div>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3>Available Recipes</h3>
        <button onClick={() => navigate("new")}>Add New</button>
      </div>
      {searchParams.get("cuisine") && !cuisineFound && <p>No recipes found</p>}
      <ul>
        {filteredRecipes.map((recipe) => (
          <li key={recipe.id}>
            <Link to={`${recipe.id}/ingredients`}>{recipe.name}</Link> &bull;{" "}
            <span>{recipe.prepTimeMinutes} mins prep</span> &bull;{" "}
            <span>{recipe.cookTimeMinutes} mins cook</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function loader() {
  const recipes = await fetchRecipes();
  const cuisines = recipes.reduce((acc, item) => {
    const key = item.cuisine;
    if (!acc.includes(key)) return [...acc, key];
    return acc;
  }, []);

  return { recipes, cuisines };
}

export default RecipesList;
