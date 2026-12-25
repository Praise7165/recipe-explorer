import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Home from "./pages/Home";
import RecipeLayout from "./pages/RecipeLayout";
import RecipesList from "./pages/RecipesList";
import About from "./pages/About";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./pages/AppLayout";
import Ingredients from "./pages/Ingredients";
import Instructions from "./pages/Instructions";

export default function App() {
  const [recipes, setRecipes] = useState([]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Layout route */}
        <Route element={<AppLayout />}>
          {/* Index route */}
          <Route index element={<Home />} />
          <Route path="home" element={<Navigate replace to="/" />} />
          <Route
            path="recipes"
            element={<RecipesList recipes={recipes} setRecipes={setRecipes} />}
          />
          <Route path="recipes/:id" element={<RecipeLayout />}>
            <Route
              index
              element={<Navigate replace={true} to="ingredients" />}
            />
            <Route path="ingredients" element={<Ingredients />} />
            <Route path="instructions" element={<Instructions />} />
          </Route>
          <Route path="about" element={<About />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
