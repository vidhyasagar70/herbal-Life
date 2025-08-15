import React, { useState, useRef } from "react";
import emailjs from "emailjs-com";

export default function BookingForm() {
  const [done, setDone] = useState(false);
  const form = useRef();

  const SERVICE_ID = "YOUR_SERVICE_ID";
  const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
  const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(() => setDone(true))
      .catch(() => alert("Something went wrong. Please try again."));
  };

  return (
    <section className="bg-white py-5" id="booking">
      <div className="container">
        <h2 className="mb-4 text-center fw-bold">Book a Session</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            {done ? (
              <div className="alert alert-success text-center">
                Thank you for booking! We'll contact you soon.
              </div>
            ) : (
              <form ref={form} onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" name="user_name" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" name="user_email" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-control" name="user_phone" required />
                </div>
                <button type="submit" className="btn btn-success w-100">
                  Book Now
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
