import { Outlet, useNavigation } from "react-router";
import NavLinkElement from "../components/NavLinkElement";
export default function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  // THIS IS A CLASSIC EXAMPLE OF A LAYOUT ROUTE
  return (
    <div className="app">
      <div>
        <nav>
          <ul className="navlinks">
            <NavLinkElement pageName="Home" pageLink="/" />
            <NavLinkElement pageName="Recipes" pageLink="/recipes" />
            <NavLinkElement pageName="About" pageLink="/about" />
          </ul>
        </nav>

        {isLoading ? <p>Loading...</p> : <Outlet />}
      </div>
    </div>
  );
}
