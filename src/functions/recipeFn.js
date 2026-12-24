export function recipeFn(array, id) {
  return array.find((recipe) => recipe.id === Number(id));
}
