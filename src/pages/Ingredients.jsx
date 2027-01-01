import { useRouteLoaderData } from "react-router";

function Ingredients() {
  const recipe = useRouteLoaderData("recipe");

  return (
    <ul>
      {recipe.ingredients.map((step, i) => (
        <li key={i}>{step}</li>
      ))}
    </ul>
  );
}

export default Ingredients;
