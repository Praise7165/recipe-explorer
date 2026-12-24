import { useOutletContext } from "react-router";

function Ingredients() {
  const recipe = useOutletContext();

  return (
    <ul>
      {recipe.ingredients.map((step, i) => (
        <li key={i}>{step}</li>
      ))}
    </ul>
  );
}

export default Ingredients;
