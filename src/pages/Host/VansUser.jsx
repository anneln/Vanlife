import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHostVans } from "../../api";

export default function HostVans() {
  const [vans, setVans] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadVans() {
      setLoading(true);
      try {
        const data = await getHostVans();
        setVans(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    loadVans();
  }, []);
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
  return (
    <div className="page">
      <h1>Your listed vans</h1>
      <div className="vans-user-list-container">
        {vans.length > 0 ? (
          vans.map((van) => (
            <div key={van.id} className="vans-user-cards">
              <Link to={`/host/vans/${van.id}`}>
                <img src={van.imageUrl} alt={van.name} width="200" />
                <div className="vans-user-infos">
                  <h2>{van.name}</h2>
                  <p className="vans-price">${van.price}/day</p>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <h2>Loading...</h2>
        )}
      </div>
    </div>
  );
}
