"use client";
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container-fluid p-0">
      {/* HERO SECTION */}
      <section className="bg-dark text-white text-center py-5 shadow-lg" style={{ minHeight: '400px', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3 text-warning italic">Zayka Recipe Finder</h1>
          <p className="lead mb-5 opacity-75">Duniya bhar ki laziz aur asaan recipes ab aapki muthi mein!</p>
          
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link href="/recipes" className="btn btn-warning btn-lg px-5 fw-bold text-dark rounded-pill shadow">
              Explore Recipes
            </Link>
            <Link href="/add-recipe" className="btn btn-outline-light btn-lg px-5 rounded-pill shadow">
              + Add New Recipe
            </Link>
          </div>
        </div>
      </section>

      {/* DASHBOARD STATS */}
      <div className="container my-5 text-center">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100 rounded-4 bg-light">
              <h3 className="fw-bold text-dark">50+</h3>
              <p className="text-muted mb-0 small text-uppercase tracking-widest">Total Recipes</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100 rounded-4 bg-light">
              <h3 className="fw-bold text-dark">4.8 ⭐</h3>
              <p className="text-muted mb-0 small text-uppercase tracking-widest">User Rating</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100 rounded-4 bg-light">
              <h3 className="fw-bold text-dark">24/7</h3>
              <p className="text-muted mb-0 small text-uppercase tracking-widest">Active Community</p>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="text-center py-5 border-top bg-white">
        <p className="text-muted mb-0 small">© 2026 Zayka Recipe Finder | Crafted by **Hira Malik**</p>
      </footer>
    </div>
  );
}