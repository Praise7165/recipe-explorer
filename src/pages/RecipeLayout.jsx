import { Outlet, useParams, useNavigate, Navigate } from "react-router";
import { fakeRecipes } from "../data/fakeRecipes";
import { recipeFn } from "../functions/recipeFn";
import NavLinkElement from "../components/NavLinkElement";

function RecipeLayout() {
  const navigate = useNavigate();
  const { id } = useParams();

  const recipe = recipeFn(fakeRecipes, id);

  if (recipe === undefined) return <Navigate to="/recipes" />;

  return (
    <div>
      <button onClick={() => navigate(-1)}>&larr; Back</button>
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
