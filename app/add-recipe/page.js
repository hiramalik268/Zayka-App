"use client";
import { useState } from 'react';
import { addRecipe } from '../services/api'; 
import { useRouter } from 'next/navigation';

export default function AddRecipe() {
  const [name, setName] = useState('');
  const [cuisine, setCuisine] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addRecipe({ name, cuisine });
      alert("Recipe Added!");
      router.push('/recipes');
    } catch (err) { alert("Error!"); }
  };

  return (
    <div className="container my-5 text-center">
      <div className="card shadow p-4 col-md-6 mx-auto">
        <h2 className="text-success mb-4">Add New Recipe</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" className="form-control mb-3" onChange={(e)=>setName(e.target.value)} required />
          <input type="text" placeholder="Cuisine" className="form-control mb-3" onChange={(e)=>setCuisine(e.target.value)} required />
          <button type="submit" className="btn btn-success w-100">Submit</button>
        </form>
      </div>
    </div>
  );
}