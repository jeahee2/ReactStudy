import { useEffect, useState } from "react";
import "./AnimalCard.css"

export default function AnimalCard() {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCat = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "https://api.thecatapi.com/v1/images/search?has_breeds=1",
        {
          headers: {
            "x-api-key": "live_1qn6k9UsBTQxToaues4MnpI2OUv5Gy7N5KDxZ48xk0ItjOfbljVZpJu6xTNRsuJl"
          }
        }
      );
      const data = await res.json();
      setCat(data[0]);
    } catch (e) {
      console.error("Error fetching cat:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCat();
  }, []);

  if (loading) return <p>로딩 중...</p>;
  if (!cat || !cat.breeds || cat.breeds.length === 0)
    return <p>고양이 정보를 불러올 수 없습니다.</p>;

  const breed = cat.breeds[0];
  

  return (
    <div className="card">
      <div className="image-wrapper">
        <img src={cat.url} alt={breed.name} />
      </div>

      <h3>🐾 {breed.name}</h3>
      <p>원산지: {breed.origin}</p>
      <p>성격: {breed.temperament}</p>
      <p>특징: {breed.description}</p>

      <button onClick={fetchCat}>다른 고양이 보기</button>
    </div>
  );
}
