
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    car: "",
    pickupDate: "",
    returnDate: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    setSuccess(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!formData.car) {
      newErrors.car = "Please select a vehicle.";
    }

    if (!formData.pickupDate) {
      newErrors.pickupDate = "Please select a pickup date.";
    } else if (formData.pickupDate < today) {
      newErrors.pickupDate = "Pickup date cannot be in the past.";
    }

    if (!formData.returnDate) {
      newErrors.returnDate = "Please select a return date.";
    } else if (
      formData.pickupDate &&
      formData.returnDate <= formData.pickupDate
    ) {
      newErrors.returnDate = "Return date must be after pickup date.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setSuccess(false);
      return;
    }

    setSuccess(true);

    console.log("Rental Enquiry:", formData);

    setFormData({
      name: "",
      email: "",
      phone: "",
      car: "",
      pickupDate: "",
      returnDate: "",
      message: ""
    });

    setErrors({});
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="section-tag">GET IN TOUCH</span>
          <h2>Ready For Your Next Journey?</h2>
          <p>
            Tell us about your travel plans.
            Fill out the enquiry form and explore your next ride with DriveEase.
          </p>
        </div>

        <div className="contact-content">

          {/* Contact Information */}
          <div className="contact-info">
            <h3>Let's Talk About Your Journey</h3>

            <p>
              Have questions about our vehicles or rental services?
              Get in touch with our team.
            </p>

            <div className="contact-info-item">
              <div className="contact-icon">
                <Phone />
              </div>
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">
                <Mail />
              </div>
              <div>
                <h4>Email</h4>
                <p>support@driveease.example</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">
                <MapPin />
              </div>
              <div>
                <h4>Location</h4>
                <p>New Delhi, India</p>
              </div>
            </div>

            <div className="contact-note">
              <h4>Your Journey, Our Priority.</h4>
              <p>
                Choose your vehicle and let us help
                you plan a comfortable journey.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="contact-form-wrapper">
            <h3>Send Your Enquiry</h3>
            <p className="form-subtitle">
              Fill in your details to get started.
            </p>

            {success && (
              <div className="success-message" role="status">
                <CheckCircle size={20} />
                Your enquiry has been validated successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span className="error-text" id="name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <span className="error-text" id="email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="10-digit mobile number"
                    maxLength="10"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && (
                    <span className="error-text" id="phone-error">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="car">Select Vehicle *</label>
                  <select
                    id="car"
                    name="car"
                    value={formData.car}
                    onChange={handleChange}
                    aria-invalid={!!errors.car}
                    aria-describedby={errors.car ? "car-error" : undefined}
                  >
                    <option value="">Choose a vehicle</option>
                    <option value="Swift Dzire">Swift Dzire</option>
                    <option value="Hyundai Creta">Hyundai Creta</option>
                    <option value="Toyota Innova">Toyota Innova</option>
                  </select>
                  {errors.car && (
                    <span className="error-text" id="car-error">
                      {errors.car}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pickupDate">Pickup Date *</label>
                  <input
                    id="pickupDate"
                    type="date"
                    name="pickupDate"
                    min={today}
                    value={formData.pickupDate}
                    onChange={handleChange}
                    aria-invalid={!!errors.pickupDate}
                    aria-describedby={errors.pickupDate ? "pickup-error" : undefined}
                  />
                  {errors.pickupDate && (
                    <span className="error-text" id="pickup-error">
                      {errors.pickupDate}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="returnDate">Return Date *</label>
                  <input
                    id="returnDate"
                    type="date"
                    name="returnDate"
                    min={formData.pickupDate || today}
                    value={formData.returnDate}
                    onChange={handleChange}
                    aria-invalid={!!errors.returnDate}
                    aria-describedby={errors.returnDate ? "return-error" : undefined}
                  />
                  {errors.returnDate && (
                    <span className="error-text" id="return-error">
                      {errors.returnDate}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Additional Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your requirements..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                Submit Enquiry
                <Send size={17} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
