import { useState } from "react";
import AnimalCard from "../components/AnimalCard";
export default function Home() {
  const [type, setType] = useState(null);

  return (
    <div className="home-container">
      <h1>🐾 고양이 도감 </h1>
      <div>

        <div
          className={`animal-option ${type === "cat" ? "active" : ""}`}
          onClick={() => setType("cat")}
        >
          <button>고양이 보러가기</button>
        </div>

        <div
          className={`animal-option ${type === "random" ? "active" : ""}`}
          onClick={() => setType("random")}
        >
        </div>
      </div>
      {type && <AnimalCard type={type} />}
    </div>
  );
}
