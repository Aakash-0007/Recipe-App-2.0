import MealCard from "./MealCard";
import { ChevronUp } from "lucide-react";
import { useRef } from "react";


export default function MealList({
  meals,
  searched,
  isFav,
  onToggleFav,
  onOpen,
  popupOpen,
}) {
  const showScrollButton = meals.length > 3 && popupOpen

  const handleref = useRef(null)
 
  // const scrollToBottom = ()=> {
  //  handleref.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  // }

  const scrollToTop = ()=> {
    handleref.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="MealList">
      <h2>{searched ? "Results" : "Random meal"}</h2>
      {searched && meals.length === 0 && <p>No meals found.</p>}
      <div className="relative bg-gray-200 dark:bg-neutral-900">
        <div className="flex flex-col overflow-y-auto fav-scroll-h max-h-132" ref={handleref}>
          
          {meals.map((meal) => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              isRandom={!searched}
              isFav={isFav(meal)}
              onToggleFav={onToggleFav}
              onOpen={onOpen}
              
            />
          ))}
        </div>
        {showScrollButton && (
          <div className=" flex items-end justify-end pr-2 pb-4 sm:pr-6 sm:pb-6 ">
            <button
              className="cursor-pointer flex border-2 sm:w-8 sm:h-8 w-6 h-6 shrink-0 items-center justify-center"
              onClick={scrollToTop}
              title="Scroll To Top of List"
            >
              <ChevronUp className="shrink-0 w-4.5 h-4.5 " />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
