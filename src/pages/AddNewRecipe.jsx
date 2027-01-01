import { Form, redirect, useNavigation, useActionData } from "react-router";
import { createRecipe } from "../utils/fetchList";

export default function AddNewRecipe() {
  const navigation = useNavigation();
  const isSubmitting = navigation.state !== "idle";

  // we use action data to collect anything we return from our action function other than the redirect
  let errors = useActionData();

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
        <label htmlFor="prep-time">Prep time (In mins)</label>
        <br />
        <input type="number" min="1" name="prepTimeMinutes" id="prep-time" />
      </div>
      <div>
        <label htmlFor="cook-time">Cook time (In mins)</label>
        <br />
        <input type="number" min="1" name="cookTimeMinutes" id="cook-time" />
      </div>
      <div>
        <label htmlFor="servings">Servings</label>
        <br />
        <input type="number" min="1" name="servings" id="servings" />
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

      {errors?.form && <p style={{ color: "red" }}>{errors.form}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating recipe" : "Create recipe"}
      </button>
    </Form>
  );
}

// As soon as the form is submitted, the request created by the form will be intercepted by the action function
export async function addRecipeAction({ request }) {
  let formData = await request.formData();

  // convert a [key, value] pair array to js object
  const data = Object.fromEntries(formData);

  // transform the data
  const recipe = {
    ...data,
    prepTimeMinutes: Number(data.prepTimeMinutes),
    cookTimeMinutes: Number(data.cookTimeMinutes),
    servings: Number(data.servings),
    ingredients: data.ingredients
      .split(",")
      .map((i) => i.trim().charAt(0).toUpperCase() + i.trim().slice(1))
      .filter(Boolean),
    instructions: data.instructions
      .split(/\r?\n/)
      .map((i) => i.trim().charAt(0).toUpperCase() + i.trim().slice(1) + ".")
      .filter(Boolean),
  };

  // Error handling
  const errors = {};

  if (!recipe.name?.trim()) errors.name = "please input a name";

  if (!recipe.cuisine?.trim()) errors.cuisine = "please input a cuisine type";

  if (Object.keys(errors).length > 0) return errors;

  // if there is no error, create a new recipe and redirect
  try {
    await createRecipe(recipe);
  } catch (err) {
    // a thrown error goes to the errorElement while a returned error goes to the actionData
    console.error(err);
    return { form: "Couldn't save the recipe. Please try again" };
  }

  return redirect(`/recipes`);
}
