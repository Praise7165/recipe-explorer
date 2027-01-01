import { Link, useSearchParams, useRouteLoaderData } from "react-router";

function RecipesList() {
  const { recipes, cuisines } = useRouteLoaderData("recipes");

  const [searchParams, setSearchParams] = useSearchParams();
  const getCuisine = searchParams.get("cuisine");
  const cuisineFound = cuisines.includes(getCuisine);
  const filteredRecipes = filterRecipes();
  function filterRecipes() {
    if (getCuisine === null) return recipes;
    else return recipes.filter((item) => item.cuisine === getCuisine);
  }

  return (
    <div className="recipes-list">
      <h4>Cuisine Category</h4>

      {cuisines.length > 0 && (
        <div className="filter-list">
          <Link
            to={`/recipes`}
            replace
            className={`filter-link ${getCuisine === null ? "focused" : ""}`}
            defaultShouldRevalidate={false}
          >
            All
          </Link>
          {cuisines.map((item) => (
            <Link
              to={`/recipes?cuisine=${item}`}
              className={`filter-link ${getCuisine === item ? "focused" : ""}`}
              key={item}
              defaultShouldRevalidate={false}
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
        <Link to="new" className="add-btn">
          Add New
        </Link>
      </div>
      {getCuisine && !cuisineFound && <p>No recipes found</p>}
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

export default RecipesList;
