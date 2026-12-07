const API = import.meta.env.VITE_MEALDB_API_URL || 'https://www.themealdb.com/api/json/v1/1'

async function getJson(path) {
  const resp = await fetch(`${API}${path}`)
  if (!resp.ok) throw new Error('Request failed')
  return resp.json()
}

export async function fetchRandomMeal() {
  const data = await getJson('/random.php')
  return data.meals[0]
}

export async function searchMeals(term) {
  const data = await getJson(`/search.php?s=${encodeURIComponent(term)}`)
  return data.meals ?? []
}

export async function filterByIngredients(list){
  const data = await getJson(`/filter.php?i=${encodeURIComponent(list)}`)
  return data.meals ?? []
}