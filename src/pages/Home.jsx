import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [searchValue, setSearch] = useState("");
  const [isLoading, setLoading] = useState(false);
  const [isError, setError] = useState(false);
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();

  async function onSearch(text) {
    if (!text) return;
    setLoading(true);
    setError(false);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${text}`
      );
      setRecipes(response.data.meals || []);
    } catch (error) {
      setError(error);
      alert(error);
    }
    setLoading(false);
  }

  function onMealClick(index) {
    navigate(`/recipe/${index}`);
  }

  return (
    <div className="home-wrapper">
      <h2>Find Your Next Favorite Dish</h2>
      <div>
        <form
          className="search-bar"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch(searchValue);
          }}
        >
          <input
            className="search-input"
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter the ingredient"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>
      </div>

      <div className="status-message">
        {isLoading && <p>Finding some recipes for you...</p>}
        {isError && (
          <p>Couldn't load results, can you try with something different?</p>
        )}
      </div>

      <ul className="recipe-list">
        {recipes.map((recipe) => (
          <li
            key={recipe.idMeal}
            className="recipe-item"
            onClick={() => onMealClick(recipe.idMeal)}
          >
            {recipe.strMeal}
          </li>
        ))}
      </ul>
    </div>
  );
}
