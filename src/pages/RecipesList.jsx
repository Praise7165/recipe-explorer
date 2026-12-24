import { Link } from "react-router";
import { fakeRecipes } from "../data/fakeRecipes";

function RecipesList() {
  return (
    <div className="recipes-list">
      <h3>Available Recipes</h3>

      <ul>
        {fakeRecipes.map((recipe) => (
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
