import { createBrowserRouter, redirect } from "react-router";
import { RouterProvider } from "react-router/dom";
import { recipeLoader } from "./utils/recipeLoader";
import { recipesLoader } from "./utils/recipesLoader";
import AppLayout from "./pages/AppLayout";
import Home from "./pages/Home";
import RecipesList from "./pages/RecipesList";
import RecipeLayout from "./pages/RecipeLayout";
import Ingredients from "./pages/Ingredients";
import Instructions from "./pages/Instructions";
import About from "./pages/About";
import RouteError from "./components/RouteError";
import AddNewRecipe, { AddRecipeAction } from "./pages/AddNewRecipe";
import PageNotFound from "./pages/PageNotFound";

const router = createBrowserRouter([
  {
    // Layout route
    Component: AppLayout,
    errorElement: <RouteError />,
    children: [
      {
        children: [
          {
            index: true,
            Component: Home,
          },
          { path: "home", loader: () => redirect("/") },
        ],
      },

      {
        path: "recipes",
        Component: RecipesList,
        // loader are used to read data
        loader: recipesLoader,
        errorElement: <RouteError />,
        shouldRevalidate: ({
          currentUrl,
          nextUrl,
          defaultShouldRevalidate,
        }) => {
          if (currentUrl.pathname === nextUrl.pathname) return false;
          return defaultShouldRevalidate;
        },
      },

      {
        path: "recipes/:id",
        Component: RecipeLayout,
        loader: recipeLoader,
        errorElement: <RouteError />,
        children: [
          { index: true, loader: () => redirect("ingredients") },
          {
            path: "ingredients",
            Component: Ingredients,
          },
          {
            path: "instructions",
            Component: Instructions,
          },
        ],
      },
      { path: "about", Component: About },
      // actions are used to write or mutate data
      { path: "recipes/new", Component: AddNewRecipe, action: AddRecipeAction },
      { path: "*", Component: PageNotFound },
    ],
  },
]);
export default function App() {
  return <RouterProvider router={router} />;
}
