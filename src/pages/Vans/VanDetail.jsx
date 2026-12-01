import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { getVan } from "../../api";

export default function VanDetail() {
  const params = useParams();
  const location = useLocation();
  const [van, setVan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadVans() {
      setLoading(true);
      try {
        const data = await getVan(params.id);
        setVan(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    loadVans();
  }, [params.id]);
  if (loading) {
    return (
      <h1 className="loading" role="status">
        Loading…
      </h1>
    );
  }
  if (error) {
    return <p role="alert">There was an error: {error.message}</p>;
  }
  const searchBack = location.state?.search || "";
  const type = location.state?.type || "all";
  return (
    <div className="van-detail-page page">
      <Link to={`../?${searchBack}`} relative="path" className="back-btn">
        <i className="fa-solid fa-arrow-left"></i>
        Back to {type} vans
      </Link>
      <div className="van-details">
        <img src={van.imageUrl} alt={van.name} />
        <span className={`van-type-badge van-span ${van.type}`}>
          {van.type}
        </span>
        <h1>{van.name}</h1>
        <p className="van-price">
          ${van.price}
          <span className="price-per-day">/day</span>
        </p>

        <p className="van-description">{van.description}</p>
        <button className="link-button find-btn">Rent this van</button>
      </div>
    </div>
  );
}
