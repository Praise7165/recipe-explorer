import { useState, useEffect } from "react";
import { Outlet, useParams, useNavigate, useMatch } from "react-router";
import NavLinkElement from "../components/NavLinkElement";

function RecipeLayout() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");

  // check if we are in the index route
  const isIndexRoute = useMatch("/recipes/:id");

  useEffect(() => {
    async function fetchRecipes() {
      setRecipe(null);
      setError("");

      try {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);

        if (!res.ok) {
          navigate("/recipes");
          throw new Error("Failed to fetch");
        }

        const data = await res.json();

        console.log(data);
        setRecipe(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    }

    if (isIndexRoute) fetchRecipes();
  }, [id, navigate, isIndexRoute]);

  if (recipe === null) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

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
