import React, { useState } from "react";
import Button from "../components/Button";

const FavoriteList = () => {
  const items = ["apple", "banana", "mango", "kiwi"];
  const [favorites, setFavorites] = useState([]);
  const toggleFavorite = (item) => {
    if (favorites.includes(item)) {
      setFavorites(favorites.filter((fav) => fav !== item));
    } else {
      setFavorites([...favorites, item]);
    }
  };
  return (
    <>
      <div>
        {items.map((item) => (
          <button key={item} onClick={() => toggleFavorite(item)}>
            {favorites.includes(item) ? "★" : "☆"} {item}
          </button>
        ))}

        <ul>
          {favorites.length > 0 ? (
            favorites.map((fav) => <li key={fav}>{fav}</li>)
          ) : (
            <p>no favorites yet</p>
          )}
        </ul>
      </div>
    </>
  );
};

export default FavoriteList;
