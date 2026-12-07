import {
  fetchRandomMeal,
  searchMeals,
  filterByIngredients,
} from "../api/meals";
import { useEffect, useState } from "react";
export function useMeals() {
  const [randomMeal, setRandomMeal] = useState(null);

  const [results, setResults] = useState([]);
  const [search, setSearch] = useState("");
  const [searched, setSearched] = useState(false);

  const [selected, setSelected] = useState(null); // meal shown in popup

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favMeals")) ?? [];
    } catch {
      return [];
    }
  });

  // replaces getRandomMeal() on page load
  useEffect(() => {
    fetchRandomMeal().then(setRandomMeal).catch(console.error);
  }, []);

  // replaces the manual localStorage calls
  useEffect(() => {
    localStorage.setItem("favMeals", JSON.stringify(favorites));
  }, [favorites]);

  async function handleSearch(term, mode) {
  // console.log("C: hook handleSearch started", term, mode);
    if (!term) return;
    try {
      let meals;
      if (mode === "name") {
        meals = await searchMeals(term);
         console.log("Z: fetched", meals);
      } else {
        const ingredient = term.toLowerCase().replace(/\s+/g, "_");
        meals = await filterByIngredients(ingredient);
         console.log("D: fetched", meals);
      }
      setResults(meals);
      setSearched(true);
    //   console.log(meals.map((m) => m.strMeal));
    } catch (err) {
      console.error(err);
    }
  }

  const isFav = (meal) => favorites.some((m) => m.idMeal === meal.idMeal);

  function toggleFav(meal) {
    setFavorites((prev) =>
      isFav(meal)
        ? prev.filter((m) => m.idMeal !== meal.idMeal)
        : [...prev, meal],
    );
  }

  const mealsToShow = searched ? results : randomMeal ? [randomMeal] : [];

  async function openMeal(meal) {
    const matches = await searchMeals(meal.strMeal);
    const fullMeal = matches.find((m) => m.idMeal === meal.idMeal);
    setSelected(fullMeal ?? meal);
    // console.log(fullMeal);
  }
    const closeMeal = () => setSelected(null);
  return {
    mealsToShow,
    favorites,
    selected,
    isFav,
    toggleFav,
    openMeal,
    runSearch: handleSearch,
    closeMeal,
    searched
  };
}
