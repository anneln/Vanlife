import { useEffect, useState, Fragment } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getVans } from "../../api";

export default function Vans() {
  const [searchParams, setSearchParams] = useSearchParams();
  const typeFilter = searchParams.get("type");
  const [vans, setVans] = useState([]);
  const [loading, setLoading] = useState();
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadVans() {
      setLoading(true);
      try {
        const data = await getVans();
        setVans(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    loadVans();
  }, []);

  function handleFilterChange(key, value) {
    setSearchParams((prevParams) => {
      if (value === null) {
        prevParams.delete(key);
      } else {
        prevParams.set(key, value);
      }
      return prevParams;
    });
  }
  if (loading) {
    return (
      <p aria-live="polite" aria-atomic="true" className="loading">
        Loading…
      </p>
    );
  }
  if (error) {
    return (
      <p aria-live="assertive" aria-atomic="true">
        There was an error: {error.message}
      </p>
    );
  }

  const vanType = typeFilter
    ? vans.filter((van) => van.type.toLowerCase() === typeFilter)
    : vans;

  const vanList = vanType.map((van) => (
    <div key={van.id} className="vans-cards">
      <Link
        to={van.id}
        state={{ search: searchParams.toString(), type: typeFilter }}
      >
        <img src={van.imageUrl} alt={van.name} width="200" />
        <div className="vans-infos">
          <h2>{van.name}</h2>
          <div className="vans-price">
            <p>${van.price}</p>
            <span className="per-day">/day</span>
          </div>
        </div>
        <span className={`van-type-badge selected ${van.type}`}>
          {van.type}
        </span>
      </Link>
    </div>
  ));

  return (
    <Fragment>
      <div className="vans-page page">
        <h1>Explore our van options</h1>
        <div className="filters-container">
          <button
            type="button"
            aria-pressed={typeFilter === "simple"}
            className={`van-type-badge simple ${typeFilter === "simple" ? "selected" : ""}`}
            onClick={() => handleFilterChange("type", "simple")}
          >
            Simple
          </button>
          <button
            type="button"
            aria-pressed={typeFilter === "luxury"}
            className={`van-type-badge luxury ${typeFilter === "luxury" ? "selected" : " "}`}
            onClick={() => handleFilterChange("type", "luxury")}
          >
            Luxury
          </button>
          <button
            type="button"
            aria-pressed={typeFilter === "rugged"}
            className={`van-type-badge rugged ${typeFilter === "rugged" ? "selected" : ""}`}
            onClick={() => handleFilterChange("type", "rugged")}
          >
            Rugged
          </button>
          {typeFilter && (
            <button
              className="clear-filters"
              onClick={() => handleFilterChange("type", null)}
            >
              Clear filters
            </button>
          )}
        </div>
        <div className="vans-list-container">{vanList}</div>
      </div>
    </Fragment>
  );
}
