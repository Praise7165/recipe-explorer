import { useOutletContext } from "react-router";

function Instructions() {
  const recipe = useOutletContext();

  return (
    <ol>
      {recipe.instructions.map((step, i) => (
        <li key={i}>{step}</li>
      ))}
    </ol>
  );
}

export default Instructions;
