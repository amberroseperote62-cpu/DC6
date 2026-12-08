"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorited, setFavorited] = useState(false);

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setFavorited((prev) => !prev)}
        className="border px-4 py-2 rounded-lg cursor-pointer"
      >
        {favorited ? "Favorited" : "Add to favorites"}
      </button>
    </div>
  );
}
