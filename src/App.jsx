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
import AddNewRecipe, { addRecipeAction } from "./pages/AddNewRecipe";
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
        id: "recipes",
        // loader are used to read data
        loader: recipesLoader,
        // data should only be reloaded in this route and its children only if there is a form method.
        shouldRevalidate: ({ formMethod, defaultShouldRevalidate }) =>
          formMethod ? defaultShouldRevalidate : false,
        errorElement: <RouteError />,
        children: [
          {
            index: true,
            Component: RecipesList,
          },
          // actions are used to write or mutate data
          {
            path: "new",
            Component: AddNewRecipe,
            action: addRecipeAction,
          },
          {
            path: ":id",
            id: "recipe",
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
        ],
      },

      { path: "about", Component: About },

      { path: "*", Component: PageNotFound },
    ],
  },
]);
export default function App() {
  return <RouterProvider router={router} />;
}
