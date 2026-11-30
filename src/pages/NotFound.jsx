import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="404-page page">
      <h1>Sorry, the page you were looking for was not found.</h1>
      <Link to="/" className="link-button return-btn">
        Return to home
      </Link>
    </div>
  );
}
