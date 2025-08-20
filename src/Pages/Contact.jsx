import React, { useState } from "react";
import "./Contact.css";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    issue: "",
    orderId: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted! Thank you for contacting us.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      issue: "",
      orderId: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-container">
      {/* Header */}
      <header className="header">
        <h1 className="logo">
          book<span>MY</span>show
        </h1>
      </header>

      {/* Hero */}
      <section className="hero">
        <h2>Contact Us</h2>
        <p>Have an issue with bookings, payments, or suggestions? We’re here to help.</p>
      </section>

      {/* Main Content */}
      <main className="main-grid">
        {/* Form */}
        <section className="card">
          <h3>Send us a message</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label>Full Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label>Phone</label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>City</label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select city</option>
                  <option>Indore</option>
                  <option>Bhopal</option>
                  <option>Pune</option>
                  <option>Mumbai</option>
                  <option>Delhi</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label>Issue Type</label>
                <select
                  name="issue"
                  value={formData.issue}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select issue</option>
                  <option>Booking Issue</option>
                  <option>Payment/Refund</option>
                  <option>Show/Timing</option>
                  <option>Offers/Promos</option>
                  <option>Account/Login</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label>Order ID (optional)</label>
                <input
                  name="orderId"
                  value={formData.orderId}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="field">
              <label>Subject</label>
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
              <button type="reset" className="btn btn-ghost">
                Reset
              </button>
            </div>
          </form>
        </section>

        {/* Help Section */}
        <aside className="card card-muted">
          <h3>Need quick help?</h3>
          <ul>
            <li>Refunds take 5–7 working days after approval.</li>
            <li>Booking not confirmed? Check “My Bookings”.</li>
            <li>Seat changes are not allowed post-confirmation.</li>
            <li>24×7 Support: support@bookmyshow.example</li>
          </ul>
        </aside>
      </main>
    </div>
  );
};

export default Contact;
