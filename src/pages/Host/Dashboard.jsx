import { Fragment } from "react";
import { Link } from "react-router-dom";

import VansUser from "./VansUser";

export default function Dashboard() {
  return (
    <Fragment>
      <div className="page">
        <div className="income-card">
          <h1>Welcome!</h1>
          <div className="income-dashboard-header">
            <p>
              Income last <Link to="/host/income">30 days</Link>
            </p>
            <Link to="/host/income" className="details-link">
              Details<span className="visually-hidden"> about income</span>
            </Link>
          </div>
          <h2 className="income-total">$2,260</h2>
        </div>
        <div className="reviews-card">
          <div className="reviews-score">
            <h2>Review score</h2>
            <i className="fa-solid fa-star star"></i>
            <p>4.5/5</p>
          </div>

          <Link to="/host/reviews" className="details-link">
            Details
          </Link>
        </div>

        <VansUser />
      </div>
    </Fragment>
  );
}
