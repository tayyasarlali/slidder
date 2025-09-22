"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    img: "/images/imgn.jpg",
    title: "Modern Workspace",
  },
  {
    img: "/images/img3.jpg",
    title: "Nature & Travel",
  },
  {
    img: "/images/img5.jpg",
    title: "Delicious Recipes",
  },
];

export default function HomePage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000); // har 3s me image change
    return () => clearInterval(timer);
  }, []);

  const current = slides[index];

  return (
    <main>
      <div className="hero">
        <img
          src={current.img}
          alt={current.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        <div className="overlay">
          <h2>{current.title}</h2>
        </div>
      </div>
    </main>
  );
}
