import { Outlet, useParams, useNavigate, useLoaderData } from "react-router";
import NavLinkElement from "../components/NavLinkElement";
import { fetchRecipe } from "../utils/fetchList";

function RecipeLayout() {
  const navigate = useNavigate();
  const { id } = useParams();

  const recipe = useLoaderData();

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
          pageLink={`recipes/${id}/ingredients`}
          color="green"
          replace
        />
        <NavLinkElement
          pageName="Instructions"
          pageLink={`recipes/${id}/instructions`}
          color="green"
          replace
        />
      </ul>
      <Outlet context={recipe} />
    </div>
  );
}

export async function loader({ params }) {
  const recipe = await fetchRecipe(params.id);
  console.log(recipe);
  return recipe;
}

export default RecipeLayout;
