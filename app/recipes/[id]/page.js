"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link'; // Edit button ke liye zaroori hai
import { getSingleRecipe, deleteRecipe } from '../../services/api';

export default function RecipeDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState(null);

  // Data Fetch karne ke liye
  useEffect(() => {
    getSingleRecipe(id)
      .then(res => setRecipe(res.data))
      .catch(err => console.error("Error fetching recipe:", err));
  }, [id]);

  // Delete Functionality
  const handleDelete = async () => {
    const confirmDelete = confirm("Are you sure you want to delete this recipe?");
    if (confirmDelete) {
      try {
        await deleteRecipe(id);
        alert("Recipe Deleted Successfully!");
        router.push('/recipes');
      } catch (err) {
        alert("Error deleting recipe");
      }
    }
  };

  if (!recipe) return <div className="text-center mt-5"><h3>Loading Recipe Details...</h3></div>;

  return (
    <div className="container my-5">
      <div className="row">
        {/* Left Side: Recipe Image */}
        <div className="col-md-5">
          <img src={recipe.image} className="img-fluid rounded shadow-lg" alt={recipe.name} />
        </div>

        {/* Right Side: Recipe Details */}
        <div className="col-md-7">
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <h1 className="fw-bold text-dark">{recipe.name}</h1>
            {/* Assignment Logic: Rating Badge */}
            <span className={`badge p-2 ${recipe.rating > 4.5 ? 'bg-success' : 'bg-secondary'}`}>
              {recipe.rating > 4.5 ? 'Highly Recommended' : 'Standard Recipe'}
            </span>
          </div>

          <p className="lead text-muted mt-2">
            <i className="fa-solid fa-earth-americas me-2"></i>{recipe.cuisine} Cuisine • 
            <i className="fa-solid fa-clock ms-3 me-2"></i>{recipe.prepTimeMinutes} Mins Cook Time
          </p>
          
          <hr />

          <h4 className="mt-4 fw-bold">Ingredients</h4>
          <ul className="list-group mb-4">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="list-group-item border-0 ps-0">
                <i className="fa-solid fa-circle-check text-success me-2"></i> {ing}
              </li>
            ))}
          </ul>

          <h4 className="fw-bold">Instructions</h4>
          <ol className="list-group list-group-numbered list-group-flush">
            {recipe.instructions.map((ins, i) => (
              <li key={i} className="list-group-item border-0">{ins}</li>
            ))}
          </ol>

          {/* Action Buttons: Update & Delete */}
          <div className="mt-5 border-top pt-4 d-flex gap-2">
            <Link href={`/update-recipe/${id}`} className="btn btn-warning px-4 fw-bold shadow-sm">
              <i className="fa-solid fa-pen-to-square me-2"></i> Edit Recipe
            </Link>

            <button onClick={handleDelete} className="btn btn-danger px-4 fw-bold shadow-sm">
              <i className="fa-solid fa-trash me-2"></i> Delete Recipe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}