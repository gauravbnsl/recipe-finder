import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Recipe.css"; // optional external stylesheet

export default function Recipe() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState();

  useEffect(() => {
    async function fetchRecipe() {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      setRecipe(response.data.meals?.[0]);
      console.log(response.data);
    }
    fetchRecipe();
  }, [id]);

  return (
    <div className="recipe-container">
      {recipe && (
        <div className="recipe-card">
          <h1 className="recipe-title">{recipe.strMeal}</h1>
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="recipe-image"
          />
          <div className="recipe-section">
            <h3>Instructions</h3>
            <p>{recipe.strInstructions}</p>
          </div>
          <div className="recipe-section">
            <h3>Ingredients</h3>
            <ul className="ingredient-list">
              {Array.from({ length: 20 }, (_, i) => {
                const ingredient = recipe[`strIngredient${i + 1}`];
                const measure = recipe[`strMeasure${i + 1}`];
                return ingredient ? (
                  <li key={i}>
                    {measure} {ingredient}
                  </li>
                ) : null;
              })}
            </ul>
          </div>
          {recipe.strYoutube && (
            <div className="recipe-section">
              <h3>Watch Tutorial</h3>
              <div className="video-container">
                <iframe
                  src={`https://www.youtube.com/embed/${
                    recipe.strYoutube.split("v=")[1]
                  }`}
                  title={recipe.strMeal}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
