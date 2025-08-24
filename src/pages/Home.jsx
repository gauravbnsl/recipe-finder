import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
    <>
      <input
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Enter the ingredient"
      />
      <button onClick={() => onSearch(searchValue)}>Search</button>
      <div>
        {isLoading ? "Finding some recipes for you..." : ""}
        {isError
          ? "Couldn't load results, can you try with something different?"
          : ""}
      </div>
      <div>
        {recipes.map((recipe, index) => (
          <li onClick={() => onMealClick(recipe.idMeal)}>{recipe.strMeal}</li>
        ))}
      </div>
    </>
  );
}
