# Recipe App

A responsive recipe finder built with **React, Vite, and Tailwind CSS**. Search meals by name or by ingredient, save favorites, and open a full recipe with ingredients, measures, instructions, and a YouTube video.

This is a rewrite of an earlier vanilla JavaScript and CSS version, moving from manual DOM updates to state-driven React components.


**Source:** [YOUR-REPO-URL] https://recipe-app-2-0-kappa.vercel.app/

Screenshot of Recipe App: <img width="575" height="892" alt="image" src="https://github.com/user-attachments/assets/ba6fffe5-be51-42cf-88ab-81152c809ed1" />


## Features

- **Two search modes.** Switch between searching by meal name and by ingredient. The mode decides which API endpoint is called.
- **Full recipe popup.** Shows the meal image, ingredients with measures, instructions, and a YouTube link for the meal that is currently open.
- **Favorites.** Save and remove favorite meals. They are stored in `localStorage`, so they persist between visits in the same browser.
- **Random meal on load.** A random meal is shown until the first search.
- **Light and dark mode.** One toggle switches the whole page, built with CSS variables and Tailwind's `dark:` variants.
- **Scrollable lists.** The results and favorites lists scroll inside their own containers with styled scrollbars, and scroll buttons appear when the list is long, which helps on phones.
- **Responsive layout.** Built mobile-first with Tailwind breakpoints.

## Tech stack

| Area | Tools |
|---|---|
| Framework | React (hooks: `useState`, `useEffect`, `useRef`, custom hooks) |
| Build tool | Vite |
| Styling | Tailwind CSS, CSS variables |
| Data | [TheMealDB](https://www.themealdb.com/api.php) REST API |
| Icons | lucide-react |
| Deployment | Git, GitHub, Vercel |

## Getting started

Requires a current Node.js LTS release.

```bash
git clone YOUR-REPO-URL
cd YOUR-REPO
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build locally
```

### Configuration

No sign-up is needed. The app uses TheMealDB's free public test key (`1`), which is not a secret. If you want to use your own key, put it in a `.env` file as `VITE_MEALDB_KEY`. Variables prefixed with `VITE_` are bundled into the client code, so never put real secrets in them.

## Project structure

```
src/
  api/
    meals.js          fetch functions (search, filter, lookup)
  hooks/
    useMeals.js       picks the right search for the current mode
  Components/
    Header.jsx
    MealSearch.jsx    owns shared state: search text, mode, favorites, selected meal
    FavoritesList.jsx
    MealList.jsx      results list
    MealCard.jsx      one meal
    MealPopup.jsx     full recipe view
    useMeals.js       picks the right search for the current mode
  App.jsx
  main.jsx
  index.css           Tailwind import and theme variables
```

## How it works

**State lives in the closest shared parent.** `MealSearch` holds the state that several components depend on (the search text, the mode, the results, the favorites, and the selected meal). Child components receive values and callback functions as props.

**Search by mode.** A `mode` value (`name` or `ingredient`) is stored in state. When the user searches, one handler checks the mode and calls the matching endpoint, so there is a single search box for both behaviors.

**Ingredient results are summaries.** TheMealDB's ingredient filter returns only a meal's name, thumbnail, and id. When a meal from an ingredient search is opened, the app fetches the full record by id so the popup has instructions, ingredients, and a video link. This happens on click rather than up front, so a search that matches many meals does not trigger a request for each one.

**Turning the API's flat fields into a list.** The API returns ingredients as 20 numbered fields (`strIngredient1` to `strIngredient20`, `strMeasure1` to `strMeasure20`). The popup builds an array of `{ name, measure }` objects from them, drops the empty slots, and combines repeated ingredient names so list keys stay unique.

**Favorites persistence.** Favorites are kept in state and synced to `localStorage` with `useEffect`, and read back as the initial state on load.

## Challenges and what I learned

- **Inconsistent data between endpoints.** Meals from the ingredient filter opened an empty popup, while the same meals from the name search worked. Logging the object showed the filter endpoint returns only three fields. The fix was to fetch the full record by id when a meal is opened.
- **Organizing components that depend on each other.** Working out which component should own which state, and how to pass functions down as props, was the biggest lesson in this project.
- **Two searches, two endpoints.** Replacing two separate inputs with one input and a mode simplified the state and removed duplicated result handling.
- **Working with unstructured API data.** Converting numbered fields into a clean array for rendering.
- **Async code in React.** `async`/`await`, `try/catch`, checking `resp.ok`, and fetching inside effects without making the effect callback itself async.

## Possible improvements

- Search by several ingredients at once. The free API supports only one per request, so this would mean one request per ingredient and combining the results.
- Automated tests (for example Vitest and React Testing Library) for the search flow and the ingredient parsing.
- Migrate to TypeScript.
- Keyboard access for the mode dropdown, and a focus-managed dialog for the recipe popup.
- Loading and error states in the UI.
- Store favorites in a backend so they survive clearing browser data.

## Credits

Recipe data and images from [TheMealDB](https://www.themealdb.com/).
