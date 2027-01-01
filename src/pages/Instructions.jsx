import { useRouteLoaderData } from "react-router";

function Instructions() {
  const recipe = useRouteLoaderData("recipe");

  return (
    <ol>
      {recipe.instructions.map((step, i) => (
        <li key={i}>{step}</li>
      ))}
    </ol>
  );
}

export default Instructions;
