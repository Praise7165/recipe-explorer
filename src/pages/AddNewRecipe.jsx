import { Form, redirect, useNavigation, useActionData } from "react-router";
import { createRecipe } from "../utils/fetchList";

export default function AddNewRecipe() {
  const navigation = useNavigation();
  const isSubmitting = navigation.state !== "idle";

  // we use action data to collect anything we return from our action function other than the redirect
  let errors = useActionData();

  console.log(errors);

  return (
    <Form action="/recipes/new" method="POST" className="add-new">
      <h1>Add a new recipe</h1>
      <div>
        <label htmlFor="recipe-name">Recipe Name</label>
        <br />
        <input type="text" name="name" id="recipe-name" />
        {errors?.name && <p style={{ color: "red" }}>{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="cuisine">Cuisine</label>
        <br />
        <input type="text" name="cuisine" id="cuisine" />
        {errors?.cuisine && <p style={{ color: "red" }}>{errors.cuisine}</p>}
      </div>
      <div>
        <label htmlFor="prep-time">Prep time</label>
        <br />
        <input type="text" name="prepTimeMinutes" id="prep-time" />
      </div>
      <div>
        <label htmlFor="cook-time">Cook time</label>
        <br />
        <input type="text" name="cookTimeMinutes" id="cook-time" />
      </div>
      <div>
        <label htmlFor="servings">Servings</label>
        <br />
        <input type="text" name="servings" id="servings" />
      </div>
      <div>
        <label htmlFor="ingredients">Ingredients (comma seperated)</label>
        <br />
        <textarea
          id="ingredients"
          name="ingredients"
          rows="4"
          required
        ></textarea>
      </div>
      <div>
        <label htmlFor="instructions">
          Instructions (Start each step on a new line)
        </label>
        <br />
        <textarea
          id="instructions"
          name="instructions"
          rows="4"
          required
        ></textarea>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating recipe" : "Create recipe"}
      </button>
    </Form>
  );
}

// As soon as the form is submitted, the request created by the form will be intercepted by the action function
export async function AddRecipeAction({ request }) {
  let formData = await request.formData();

  // convert a [key, value] pair array to js object
  const data = Object.fromEntries(formData);

  // transform the data
  const recipe = {
    ...data,
    prepTimeMinutes: Number(data.prepTimeMinutes),
    cookTimeMinutes: Number(data.cookTimeMinutes),
    servings: Number(data.servings),
    ingredients: data.ingredients.split(","),
    instructions: data.instructions.split("\n"),
  };

  // Error handling
  const errors = {};

  if (!recipe.name?.trim()) errors.name = "please input a name";

  if (!recipe.cuisine?.trim()) errors.cuisine = "please input a cuisine type";

  if (Object.keys(errors).length > 0) return errors;

  // if there is no error, create a new recipe and redirect
  const newRecipe = await createRecipe(recipe);

  return redirect(`/recipes`);
}
