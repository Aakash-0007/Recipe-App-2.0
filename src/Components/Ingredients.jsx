// import { filterByIngredients } from '../api/meals'
// import { useState, useEffect} from 'react'
// export default function Ingredients(list){


// // Enter list of Ingredients, Show only the meals which contain said Ingredients
// //use filter by ingredients function defined in api which filters meal by ingredients?
// // default search paramater only takes 1 ingredient, how do I make it input multiple ingredients
// // can enter list of ingredients, ignore commas, blank spaces, filter by words


// const [search, setSearch] = useState('')
// const [searched, setSearched] = useState(false)
// const [results, setResults] = useState(false)
// const [ingredients, setIngredients] = useState(false)

// async function handleSearch() {
//     if (!search.trim()) return
//     try {
//       setResults(await searchIngredients(search))
//       setSearched(true)
//     } catch (err) {
//       console.error(err)
//     }
//   }

//  return (

//     <div>
//         <input
        
//         onChange={(e) => setSearch(e.target.value)}
//         onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
//         placeholder="Enter Ingredients:"
//         className='mt-2'
//       />
//       <button onClick={handleSearch}>a</button>
//     </div>
//  )
// }