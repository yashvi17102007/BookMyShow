import React, { useState } from "react";

const categories = [
  "Movies",
  "Stream",
  "Events",
  "Plays",
  "Sports",
  "Activities",
];

export default function Search() {
  const [selectedIndex, setSelectedIndex] = useState(null);


  return (
    <>
      <style>{`
        .container {
          width: 100%;
          max-width: 600px;
          margin: 2rem auto;
          font-family: Arial, sans-serif;
        }
        .search-container {
          display: flex;
          justify-content: center;
          margin-bottom: 1rem;
        }
        .search-input {
          width: 100%;
          max-width: 600px;
          height: 40px;
          border-radius: 20px;
          border: none;
          background-color: #f0f0f0;
          padding: 0 20px;
          font-size: 1rem;
          color: #555;
          outline-offset: 2px;
          outline-color: #ddd;
        }
        .search-input::placeholder {
          color: #b6b6b6;
          font-weight: 400;
        }
        .categories-container {
          display: flex;
          overflow-x: auto;
          background: white;
          border-radius: 16px;
          padding: 0.25rem 0.5rem;
          box-shadow: 0 6px 15px rgba(0,0,0,0.1);
          scrollbar-width: none; /* Firefox */
        }
        .categories-container::-webkit-scrollbar {
          display: none; /* Chrome, Safari */
        }
        .category-pill {
          flex: 0 0 auto;
          margin: 0 0.4rem;
          padding: 0.3rem 0.9rem;
          font-size: 0.9rem;
          text-align: center;
          color: #e72d40;
          background: #fff;
          border: 1px solid #e72d40;
          border-radius: 50px;
          cursor: pointer;
          user-select: none;
          transition: background-color 0.2s ease, box-shadow 0.2s ease;
          white-space: nowrap;
        }
        .category-pill:hover {
          background-color: rgba(231,45,64,0.1);
          box-shadow: 0 0 4px 1px rgba(231,45,64,0.3);
        }
        .category-pill.selected {
          background-color: #e72d40;
          color: white;
          box-shadow: 0 0 8px 1px rgba(231,45,64,0.7);
        }
        .arrow-container {
          display: flex;
          align-items: center;
          padding-left: 0.2rem;
          cursor: pointer;
          user-select: none;
          color: #777;
          font-weight: bold;
          font-size: 1.2rem;
          transition: color 0.2s ease;
        }
        .arrow-container:hover {
          color: #e72d40;
        }
      `}</style>
      <div className="container">
        <div className="search-container">
          <input
            className="search-input"
            placeholder="Search for Movies, Events, Plays & more"
            aria-label="Search for Movies, Events, Plays & more"
          />
        </div>
        <div className="categories-container" role="list">
          {categories.map((cat, idx) => (
            <button
              aria-selected={selectedIndex === idx}
              role="listitem"
              key={cat}
              className={
                "category-pill" + (selectedIndex === idx ? " selected" : "")
              }
              onClick={() => setSelectedIndex(idx)}
              type="button"
            >
              {cat}
            </button>
          ))}
          <div className="arrow-container" aria-label="More categories" tabIndex={0} role="button">{'\u276F' /* Right arrow */}</div>
        </div>
      </div>
    </>
  );
}


