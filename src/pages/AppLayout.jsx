import { Outlet } from "react-router";
import NavLinkElement from "../components/NavLinkElement";
export default function AppLayout() {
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

        <Outlet />
      </div>
    </div>
  );
}
