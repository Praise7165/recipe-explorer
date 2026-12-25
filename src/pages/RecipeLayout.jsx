import { useState, useEffect } from "react";
import { Outlet, useParams, useNavigate } from "react-router";
import NavLinkElement from "../components/NavLinkElement";

function RecipeLayout() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    // clean up
    let ignore = false;

    async function fetchRecipes() {
      setRecipe(null);
      setError("");

      try {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();

        if (!ignore) setRecipe(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    }

    fetchRecipes();

    () => {
      ignore = true;
    };
  }, [id]);

  if (error)
    return (
      <div>
        <p>{error}</p>
        <button onClick={() => navigate("/recipes", { replace: true })}>
          &larr; back
        </button>
      </div>
    );

  if (recipe === null) return <p>Loading...</p>;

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
