import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Recipe.css";

export default function Recipe() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState();

  useEffect(() => {
    async function fetchRecipe() {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      setRecipe(response.data.meals?.[0]);
    }
    fetchRecipe();
  }, [id]);

  return (
    <div className="recipe-wrapper">
      {recipe && (
        <div className="recipe-card">
          <h1 className="recipe-title">{recipe.strMeal}</h1>

          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="recipe-image"
          />

          <section className="recipe-section">
            <h2>Instructions</h2>
            <p>{recipe.strInstructions}</p>
          </section>

          <section className="recipe-section">
            <h2>Ingredients</h2>
            <ul className="ingredient-list">
              {Array.from({ length: 20 }, (_, i) => {
                const ingredient = recipe[`strIngredient${i + 1}`];
                const measure = recipe[`strMeasure${i + 1}`];
                return ingredient ? (
                  <li key={i}>
                    <span className="ingredient">{ingredient}</span> –{" "}
                    <span className="measure">{measure}</span>
                  </li>
                ) : null;
              })}
            </ul>
          </section>

          {recipe.strYoutube && (
            <section className="recipe-section">
              <h2>Watch Tutorial</h2>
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
            </section>
          )}
        </div>
      )}
    </div>
  );
}
