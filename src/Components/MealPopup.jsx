export default function MealPopup({ meal, onClose }) {
  // the API has strIngredient1..20 and strMeasure1..20

  
  const ingredients = Array.from({ length: 20 }, (_, i) => ({
    name: meal[`strIngredient${i + 1}`],
    measure: meal[`strMeasure${i + 1}`],
  })).filter((ing) => ing.name && ing.name.trim())
  
  const embedUrl = meal.strYoutube?.replace("watch?v=", "embed/");
  return (
    <div className="Selected Meal">
      <div className="flex flex-col sm:flex-row sm:justify-around mt-3 sm:mt-6 items-center">
      <h2 className="text-center">{meal.strMeal}</h2>
      <button className=" cursor-pointer border-2 sm:w-8 sm:h-8 w-6 h-6 shrink-0" onClick={onClose} title="Close Recipe">✕</button>
      </div>
      <div className="flex flex-col mt-2">
      <div className=" sm:justify-around sm:flex">
      <img className="mx-auto size-62.5 object-cover" src={meal.strMealThumb} alt={meal.strMeal}  />
      {embedUrl && (
      <iframe  className="mx-auto my-2 sm:my-0 size-62.5" src={embedUrl} ></iframe>
      )}
      </div>
      <div>
      <p className="text-left pl-2 pr-2">{meal.strInstructions}</p>
      <h3 className="font-bold">Ingredients:</h3>
      <ul>
        {ingredients.map((ing,i) => (
          <li key={`${ing.name}-${i}`}>
            {ing.name} - {ing.measure}
          </li>
        ))}
      </ul>
      </div></div>
    </div>
  )
}