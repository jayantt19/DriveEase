
import { useState } from "react";
import {
  Users,
  Fuel,
  Settings,
  ArrowRight,
  Check,
  CarFront,
  ShieldCheck
} from "lucide-react";
import "../styles/Cars.css";

const carData = [
  {
    id: 1,
    name: "Swift Dzire",
    category: "COMPACT SEDAN",
    price: 1499,
    seats: 5,
    fuel: "Petrol",
    transmission: "Manual",
    image: "https://mc.bajajfinserv.in/media/catalog/product/d/z/dzirevximtpetrolmagmagrey_additional3_1.jpg",
    description: "Perfect for city drives and everyday journeys."
  },
  {
    id: 2,
    name: "Hyundai Creta",
    category: "PREMIUM SUV",
    price: 2499,
    seats: 5,
    fuel: "Diesel",
    transmission: "Automatic",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFcBEIVQ89WeJmoxd36Hb4wPkknAj-uzBYEqJif-50hb1j0-9zE-8kM9At&s=10",
    description: "Enjoy comfort and performance on every road."
  },
  {
    id: 3,
    name: "Toyota Innova",
    category: "FAMILY MUV",
    price: 3499,
    seats: 7,
    fuel: "Diesel",
    transmission: "Automatic",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGovXOev_LFxget6I9oCN_2_VYtfWhBRS6MPljgDDUFC6wPi8kRZtirNCw&s=10",
    description: "Spacious travel for family and group trips."
  }
];

function Cars() {
  const [selectedCars, setSelectedCars] = useState([]);

  const handleCompare = (carId) => {
    setSelectedCars((prev) => {
      if (prev.includes(carId)) {
        return prev.filter((id) => id !== carId);
      }

      if (prev.length >= 3) {
        return prev;
      }

      return [...prev, carId];
    });
  };

  const carsToCompare = carData.filter((car) =>
    selectedCars.includes(car.id)
  );

  return (
    <section className="cars-section" id="cars">

      <div className="cars-container">

        {/* Section Heading */}
        <div className="cars-heading">
          <span className="section-tag">OUR VEHICLE COLLECTION</span>

          <h2>
            Find The Perfect Car
            <span> For Your Journey</span>
          </h2>

          <p>
            Explore our carefully selected collection of vehicles.
            Compare features, choose your favourite and enjoy
            a comfortable journey.
          </p>
        </div>

        {/* Vehicle Cards */}
        <div className="cars-grid">

          {carData.map((car) => (
            <div className="car-card" key={car.id}>

              <div className="car-image-container">
                <img src={car.image} alt={car.name} />
                <span className="car-category">{car.category}</span>
              </div>

              <div className="car-details">

                <h3>{car.name}</h3>
                <p className="car-description">{car.description}</p>

                <div className="car-specifications">
                  <span>
                    <Users size={17} />
                    {car.seats} Seats
                  </span>

                  <span>
                    <Fuel size={17} />
                    {car.fuel}
                  </span>

                  <span>
                    <Settings size={17} />
                    {car.transmission}
                  </span>
                </div>

                <div className="car-card-bottom">
                  <div className="car-price">
                    <h3>₹{car.price.toLocaleString("en-IN")}</h3>
                    <span>per day</span>
                  </div>

                  <a href="#contact" className="car-book-btn">
                    Enquire <ArrowRight size={16} />
                  </a>
                </div>

                <label className="compare-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedCars.includes(car.id)}
                    onChange={() => handleCompare(car.id)}
                    disabled={
                      selectedCars.length === 3 &&
                      !selectedCars.includes(car.id)
                    }
                  />

                  <span>
                    <Check size={14} />
                  </span>

                  Compare this car
                </label>

              </div>
            </div>
          ))}

        </div>

        {/* Comparison Table */}
        {carsToCompare.length > 0 && (
          <div className="comparison-container">

            <div className="comparison-heading">
              <div>
                <span className="section-tag">VEHICLE COMPARISON</span>
                <h3>Compare Your Selected Cars</h3>
              </div>

              <button
                className="clear-compare"
                onClick={() => setSelectedCars([])}
              >
                Clear Selection
              </button>
            </div>

            <div className="comparison-table-wrapper">
              <table className="comparison-table">

                <thead>
                  <tr>
                    <th>Features</th>

                    {carsToCompare.map((car) => (
                      <th key={car.id}>{car.name}</th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>Rental Price</td>
                    {carsToCompare.map((car) => (
                      <td key={car.id}>
                        ₹{car.price.toLocaleString("en-IN")}/day
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td>Seats</td>
                    {carsToCompare.map((car) => (
                      <td key={car.id}>{car.seats}</td>
                    ))}
                  </tr>

                  <tr>
                    <td>Fuel Type</td>
                    {carsToCompare.map((car) => (
                      <td key={car.id}>{car.fuel}</td>
                    ))}
                  </tr>

                  <tr>
                    <td>Transmission</td>
                    {carsToCompare.map((car) => (
                      <td key={car.id}>{car.transmission}</td>
                    ))}
                  </tr>
                </tbody>

              </table>
            </div>

            <p className="comparison-note">
              Select up to 3 vehicles to compare their features.
            </p>

          </div>
        )}

        {/* Services within Section 2 */}
        <div className="services-content" id="services">

          <div className="services-heading">
            <span className="section-tag">WHY CHOOSE DRIVE EASE?</span>
            <h2>More Than Just A Ride</h2>
          </div>

          <div className="services-grid">

            <div className="service-card">
              <div className="service-icon">
                <CarFront size={26} />
              </div>
              <h3>Wide Vehicle Selection</h3>
              <p>
                Choose from a variety of vehicles for
                your different travel needs.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <Settings size={26} />
              </div>
              <h3>Comfortable Rides</h3>
              <p>
                Enjoy well-maintained vehicles designed
                for comfortable journeys.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <ShieldCheck size={26} />
              </div>
              <h3>Reliable Service</h3>
              <p>
                Experience a simple and convenient
                vehicle rental process.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Cars;
