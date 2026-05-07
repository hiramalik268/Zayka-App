"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
// Sahi Path: Do level piche ja kar 'services' folder mein api dhoondna
import { getSingleRecipe, updateRecipe } from '../../services/api'; 

export default function UpdateRecipe() {
  const { id } = useParams();
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', cuisine: '', difficulty: 'Easy' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSingleRecipe(id).then(res => {
      setFormData({ name: res.data.name, cuisine: res.data.cuisine, difficulty: res.data.difficulty });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateRecipe(id, formData);
      alert("Recipe Updated Successfully!");
      router.push(`/recipes/${id}`);
    } catch (err) {
      alert("Error updating recipe");
    }
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <Link href={`/recipes/${id}`} className="btn btn-outline-secondary mb-3">← Back</Link>
          <div className="card shadow border-0 p-4">
            <h2 className="text-center mb-4 text-warning fw-bold">Update Recipe</h2>
            <form onSubmit={handleUpdate}>
              <div className="mb-3 text-start">
                <label className="form-label fw-bold">Recipe Name</label>
                <input type="text" className="form-control" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div className="mb-3 text-start">
                <label className="form-label fw-bold">Cuisine</label>
                <input type="text" className="form-control" value={formData.cuisine} onChange={(e) => setFormData({...formData, cuisine: e.target.value})} required />
              </div>
              <div className="mb-4 text-start">
                <label className="form-label fw-bold">Difficulty</label>
                <select className="form-select" value={formData.difficulty} onChange={(e) => setFormData({...formData, difficulty: e.target.value})}>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <button type="submit" className="btn btn-warning w-100 fw-bold py-2">Update & Save</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}