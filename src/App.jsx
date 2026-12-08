import { useState, useEffect, useRef } from "react";
import { Analytics } from "@vercel/analytics/react";
import {
  FavoritesList,
  Header,
  MealSearch,
  MealCard,
  MealList,
  MealPopup,
} from "./Components";
import { useMeals } from "./Components/useMeals";

const App = () => {
  const [isDark, setIsDark] = useState(false);
  const {
    favorites,
    selected,
    isFav,
    toggleFav,
    openMeal,
    mealsToShow,
    searched,
    runSearch,
    closeMeal,
  } = useMeals();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(()=>{
    if (selected){
      popupRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } 
  })

  const popupRef = useRef(null);

  function scrollToMealPopup() {
    popupRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  
  return (
    <div className="mx-5 my-5  border-3 sm:mx-9 sm:my-9 sm:border-4">
      {" "}
      <div className={isDark ? "dark" : ""}>
        <Header onToggleDark={() => setIsDark((prev) => !prev)} />
        <MealSearch onSearch={runSearch} />
        <FavoritesList
          favorites={favorites}
          onOpen={openMeal}
          onRemove={toggleFav}
        />
        <MealList
          meals={mealsToShow}
          searched={searched}
          isFav={isFav}
          onToggleFav={toggleFav}
          onOpen={openMeal}
          onScrollToMealPopup={scrollToMealPopup}
          popupOpen={selected !== null}
        />
        {selected && (
          <div ref={popupRef}>
            <MealPopup meal={selected} onClose={closeMeal} />{" "}
          </div>
        )}
        <Analytics />
      </div>
    </div>
  );
};

export default App;
