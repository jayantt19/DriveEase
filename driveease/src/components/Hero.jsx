
import { ArrowRight, Play, ShieldCheck, Clock, CarFront } from "lucide-react";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <div className="hero-tag">
            <span className="tag-dot"></span>
            YOUR JOURNEY STARTS HERE
          </div>

          <h1>
            Drive Your Dreams.
            <span> Explore More.</span>
          </h1>

          <p className="hero-description">
            Discover the freedom of the open road with DriveEase.
            Choose from our premium collection of vehicles and
            make every journey comfortable and memorable.
          </p>

          <div className="hero-buttons">
            <a href="#cars" className="hero-primary-btn">
              Explore Our Cars
              <ArrowRight size={19} />
            </a>

            <a href="#services" className="hero-secondary-btn">
              <Play size={17} />
              Our Services
            </a>
          </div>

          <div className="hero-highlights">
            <div className="highlight-item">
              <ShieldCheck size={22} />
              <div>
                <h4>Trusted Service</h4>
                <p>Reliable journeys</p>
              </div>
            </div>

            <div className="highlight-item">
              <Clock size={22} />
              <div>
                <h4>Flexible Rentals</h4>
                <p>Your time, your choice</p>
              </div>
            </div>

            <div className="highlight-item">
              <CarFront size={22} />
              <div>
                <h4>Quality Cars</h4>
                <p>Comfortable rides</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Image */}
        <div className="hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
            alt="Premium sports car available for rental"
            className="hero-image"
          />

          <div className="hero-image-label">
            <span>DISCOVER YOUR NEXT RIDE</span>
            <h3>Every Mile Matters.</h3>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
