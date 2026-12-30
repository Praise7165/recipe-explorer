import { Form } from "react-router";

export default function AddNewRecipe() {
  return (
    <Form>
      <h1>Add a new recipe</h1>
      <div>
        <label htmlFor="recipe-name">Recipe Name</label>
        <br />
        <input type="text" name="name" id="recipe-name" />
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
        <label htmlFor="servings">Ingredients</label>
        <br />
        <textarea></textarea>
      </div>

      <button type="submit">Submit</button>
    </Form>
  );
}
