import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AppLayout from "./pages/AppLayout";
import Home from "./pages/Home";
import RecipesList, { loader as recipesLoader } from "./pages/RecipesList";
import RecipeLayout, { loader as recipeLoader } from "./pages/RecipeLayout";
import Ingredients from "./pages/Ingredients";
import Instructions from "./pages/Instructions";
import About from "./pages/About";
import RouteError from "./components/RouteError";
import AddNewRecipe from "./pages/AddNewRecipe";

const router = createBrowserRouter([
  {
    // Layout route
    Component: AppLayout,
    errorElement: <RouteError />,
    children: [
      {
        path: "/",
        children: [
          {
            index: true,
            Component: Home,
          },
          { path: "home", Component: Home },
        ],
      },

      {
        path: "recipes",
        Component: RecipesList,
        loader: recipesLoader,
        errorElement: <RouteError />,
      },

      {
        Component: RecipeLayout,
        loader: recipeLoader,
        errorElement: <RouteError />,
        children: [
          {
            path: "recipes/:id/ingredients",
            index: true,
            Component: Ingredients,
          },
          {
            path: "recipes/:id/instructions",
            Component: Instructions,
          },
        ],
      },
      { path: "about", Component: About },
      { path: "recipes/new", Component: AddNewRecipe },
    ],
  },
]);
export default function App() {
  return <RouterProvider router={router} />;
}
