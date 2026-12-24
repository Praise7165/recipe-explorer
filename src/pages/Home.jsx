import { Link } from "react-router";

function Home() {
  return (
    <div>
      <h1>Recipe explorer</h1>
      <p>
        Welcome to the recipe explorer with the world best recipe you can find
        anywhere in the world
      </p>
      <Link to="/recipes">Explore Recipes</Link>
    </div>
  );
}

export default Home;
