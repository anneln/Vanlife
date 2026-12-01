import { Fragment, useEffect, useState } from "react";
import { Link, useParams, Outlet, NavLink } from "react-router-dom";
import { getHostVan } from "../../api";

export default function VansUserDetail() {
  const params = useParams();
  const activeStyle = {
    fontWeight: 700,
    color: " #161616",
    textDecoration: "underline",
  };
  const [vanHost, setVanHost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadVans() {
      setLoading(true);
      try {
        const data = await getHostVan(params.id);
        setVanHost(data);
        console.log(data);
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

  return (
    <Fragment>
      <div className="page">
        <Link to=".." relative="path" className="back-btn">
          <i className="fa-solid fa-arrow-left"></i>
          Back to all vans
        </Link>
        <div className="host-van-detail-container">
          <div className="vanhost-details">
            <img src={vanHost.imageUrl} alt={vanHost.name} width={250} />
            <div className="vanhost-infos">
              <span className={`van-type-badge van-span ${vanHost.type}`}>
                {vanHost.type}
              </span>
              <h2>{vanHost.name}</h2>
              <p className="van-price">
                ${vanHost.price}
                <span className="price-per-day">/day</span>
              </p>
            </div>
          </div>
          <nav className="van-nav" aria-label="Van sections">
            <NavLink
              to="."
              end
              style={({ isActive }) => (isActive ? activeStyle : null)}
            >
              Infos
            </NavLink>
            <NavLink
              to="pricing"
              style={({ isActive }) => (isActive ? activeStyle : null)}
            >
              Pricing
            </NavLink>
            <NavLink
              to="photos"
              style={({ isActive }) => (isActive ? activeStyle : null)}
            >
              Photos
            </NavLink>
          </nav>

          <Outlet context={{ vanHost }} />
        </div>
      </div>
    </Fragment>
  );
}
