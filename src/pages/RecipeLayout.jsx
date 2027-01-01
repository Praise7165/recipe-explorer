import { Outlet, useNavigate, useLoaderData } from "react-router";
import NavLinkElement from "../components/NavLinkElement";

function RecipeLayout() {
  const navigate = useNavigate();
  const recipe = useLoaderData();

  return (
    <div>
      <button onClick={() => navigate(-1, { defaultShouldRevalidate: false })}>
        &larr; Back
      </button>

      <div>
        <h3>{recipe.name}</h3>
        <p>
          <span>Prep time: </span>
          <em>{recipe.prepTimeMinutes} mins</em>
        </p>
        <p>
          <span>Cook time: </span>
          <em>{recipe.cookTimeMinutes} mins</em>
        </p>
        <p>
          <span>Servings: </span>
          <em>{recipe.servings}</em>
        </p>
      </div>
      <ul className="navlinks recipe-tabs">
        <NavLinkElement
          pageName="Ingredients"
          pageLink="ingredients"
          color="green"
          replace
        />
        <NavLinkElement
          pageName="Instructions"
          pageLink="instructions"
          color="green"
          replace
        />
      </ul>
      <Outlet context={recipe} />
    </div>
  );
}

export default RecipeLayout;
