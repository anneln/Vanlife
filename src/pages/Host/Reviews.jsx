import { Fragment, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { getReviews } from "../../api";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const total = reviews.length;
  const averageRating =
    total > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0;

  const ratingBars = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((review) => review.rating === stars).length;
    return {
      stars,
      percent: total > 0 ? Math.round((count / total) * 100) : 0,
    };
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadReviews() {
      fetch("/api/host/reviews");
      setLoading(true);
      try {
        const data = await getReviews();
        setReviews(data);
        console.log(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    loadReviews();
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
    <Fragment>
      <div className="page">
        <div className="reviews-header">
          <h1>Your reviews</h1>
          <p>
            last <u>30 days</u>
          </p>
        </div>
        <div className="average-section">
          <h2>{averageRating}</h2>
          <i className="fa-solid fa-star star"></i>
          <p>overall rating</p>
        </div>
        <div className="rating-bars">
          {ratingBars.map((bar) => (
            <div key={bar.stars} className="bar-row">
              <span className="bar-label">
                {bar.stars} {bar.stars === 1 ? "star" : "stars"}
              </span>

              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${bar.percent}%` }}
                ></div>
              </div>
              <span className="bar-percent">{bar.percent}%</span>
            </div>
          ))}
        </div>

        <h2>Reviews ({reviews.length})</h2>
        {reviews.map((review) => (
          <div key={review.id} className="review-container">
            <div className="rating-review">
              {Array.from({ length: 5 }, (_, index) => (
                <span key={index}>
                  {index < review.rating ? (
                    <i className="fa-solid fa-star star"></i>
                  ) : (
                    <i className="fa-regular fa-star star"></i>
                  )}
                </span>
              ))}
            </div>
            <div className="author-date-review">
              <h3>{review.name}</h3>
              <p>{review.date}</p>
            </div>
            <p className="review-description">{review.text}</p>
          </div>
        ))}
        <Outlet />
      </div>
    </Fragment>
  );
}
