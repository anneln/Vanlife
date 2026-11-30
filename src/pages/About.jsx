import { Link } from "react-router-dom";

const aboutimg = new URL("../assets/about.png", import.meta.url).href;

export default function About() {
  return (
    <div className="about-page-container">
      <img
        className="about-hero"
        src={aboutimg}
        alt="a man on a van looking stars"
        aria-label="Van life spirit"
      />
      <main className="main main-about">
        <h1 className="about-title">
          Don’t squeeze in a sedan when you could relax in a van.
        </h1>
        <p className="about-decsription">
          Our mission is to enliven your road trip with the perfect travel van
          rental. Our vans are recertified before each trip to ensure your
          travel plans can go off without a hitch. (Hitch costs extra 😉)
        </p>
        <p className="about-decsription">
          Our team is full of vanlife enthusiasts who know firsthand the magic
          of touring the world on 4 wheels.
        </p>
        <div className="cta-about">
          <h2>
            Your destination is waiting.
            <br /> Your van is ready.
          </h2>
          <Link className="link-button about-btn" to="/vans">
            Explore our vans
          </Link>
        </div>
      </main>
    </div>
  );
}
