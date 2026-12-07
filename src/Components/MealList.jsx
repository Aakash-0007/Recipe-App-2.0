   import MealCard from "./MealCard"

   export default function MealList({meals, searched, isFav, onToggleFav, onOpen }){
    return(
        
    <div className="MealList">
      <h2>{searched ? "Results" : "Random meal"}</h2>
      {searched && meals.length === 0 && <p>No meals found.</p>}
        <div className="overflow-y-auto fav-scroll-h max-h-132 bg-gray-200 dark:bg-neutral-900">    
        {meals.map((meal) => (
          <MealCard
            key={meal.idMeal}
            meal={meal}
            isRandom={!searched}
            isFav={isFav(meal)}
            onToggleFav={onToggleFav}
            onOpen={onOpen}
          />
        ))}</div>  
      </div>)
      
    }