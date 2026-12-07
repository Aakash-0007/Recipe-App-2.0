export default function FavoritesList({ favorites, onOpen, onRemove }) {
  return (
    <div className="Favorites">
      <h2 className="mt-8">Favorites</h2>
      <div className="overflow-hidden mx-auto my-2 max-w-md  rounded-2xl border-2">
        <div className="fav-scroll overflow-x-auto">
          <ul className="flex w-max mt-2">
            {favorites.map((meal) => (
              <li key={meal.idMeal} className="mx-3 shrink-0">
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  width={70}
                  onClick={() => onOpen(meal)}
                  title={meal.strMeal}
                  className="cursor-pointer"
                />
                <button
                  className="cursor-pointer"
                  onClick={(e) => {
                    onRemove(meal);
                  }}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
