export default function MealCard({ meal, isRandom, isFav, onToggleFav, onOpen }) {
  return (
    <div onClick={() => onOpen(meal)} className="cursor-pointer">
      {isRandom && <span>{meal.strMeal}</span>}
      <img src={meal.strMealThumb} alt={meal.strMeal} width={200} className="mx-auto"/>
      <h4>{meal.strMeal}</h4>
      <button
        onClick={(e) => {
          e.stopPropagation() // don't also open the popup
          onToggleFav(meal)
        }}
      >
        {isFav ? '♥' : '♡'}
      </button>
    </div>
  )
}