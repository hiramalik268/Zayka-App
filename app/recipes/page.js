"use client";
import { useEffect, useState } from 'react';
import { getRecipes } from '../services/api';
import Link from 'next/link';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRecipes()
      .then(res => {
        setRecipes(res.data.recipes);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="text-center mt-5"><h3>Loading Recipes...</h3></div>;

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 fw-bold">Our Delicious Recipes</h2>
      <div className="row g-4">
        {recipes.map((r) => (
          <div className="col-md-4" key={r.id}>
            <div className="card h-100 shadow-sm border-0">
              <img src={r.image} className="card-img-top" alt={r.name} style={{height: '200px', objectFit: 'cover'}} />
              <div className="card-body">
                <h5 className="card-title fw-bold">{r.name}</h5>
                <p className="text-muted mb-1">🌍 {r.cuisine} | ⚡ {r.difficulty}</p>
                <p className="text-warning fw-bold">Rating: {r.rating} ⭐</p>
                <Link href={`/recipes/${r.id}`} className="btn btn-dark w-100">
                  View Full Recipe
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}