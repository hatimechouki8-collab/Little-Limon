import React, { useState } from "react";

export default function BookingForm({ availableTimes = ["17:00", "18:00", "19:00", "20:00", "21:00"], onSubmitBooking }) {
  const today = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState(today);
  const [time, setTime] = useState(availableTimes[0] || "17:00");
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState("Birthday");
  const [name, setName] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Validation function for edge cases
  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Please enter your full name.";
    }
    if (!date) {
      newErrors.date = "Please choose a reservation date.";
    } else if (date < today) {
      newErrors.date = "Date cannot be in the past.";
    }
    if (!time) {
      newErrors.time = "Please select a time slot.";
    }
    if (guests < 1 || guests > 10 || isNaN(guests)) {
      newErrors.guests = "Number of guests must be between 1 and 10.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const bookingData = { name: name.trim(), date, time, guests: Number(guests), occasion };
      setSubmitted(true);
      if (onSubmitBooking) {
        onSubmitBooking(bookingData);
      }
    }
  };

  if (submitted) {
    return (
      <section className="confirmation-box" aria-live="polite">
        <h2>Reservation Confirmed!</h2>
        <p>
          Thank you, <strong>{name}</strong>! Your table for{" "}
          <strong>{guests}</strong> {Number(guests) === 1 ? "guest" : "guests"} on{" "}
          <strong>{date}</strong> at <strong>{time}</strong> ({occasion}) is booked.
        </p>
        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setGuests(2);
          }}
        >
          Make Another Reservation
        </button>
      </section>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-label="Table booking form">
      <h2>Reserve a Table</h2>

      <div className="form-group">
        <label htmlFor="res-name">Full Name *</label>
        <input
          type="text"
          id="res-name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Hatim Echouki"
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && (
          <span className="error-msg" role="alert">
            {errors.name}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="res-date">Choose Date *</label>
        <input
          type="date"
          id="res-date"
          name="date"
          value={date}
          min={today}
          onChange={(e) => setDate(e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.date)}
        />
        {errors.date && (
          <span className="error-msg" role="alert">
            {errors.date}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose Time *</label>
        <select
          id="res-time"
          name="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.time)}
        >
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {errors.time && (
          <span className="error-msg" role="alert">
            {errors.time}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of Guests (1–10) *</label>
        <input
          type="number"
          id="guests"
          name="guests"
          min="1"
          max="10"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          aria-required="true"
          aria-invalid={Boolean(errors.guests)}
        />
        {errors.guests && (
          <span className="error-msg" role="alert">
            {errors.guests}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Casual Dining">Casual Dining</option>
        </select>
      </div>

      <button type="submit" className="btn-primary">
        Make Your Reservation
      </button>
    </form>
  );
}