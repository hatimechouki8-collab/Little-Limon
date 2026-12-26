import React from "react";
import Header from "./components/Header";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  const handleBookingSubmit = (data) => {
    console.log("Booking submitted:", data);
  };

  return (
    <div id="home" className="app-wrapper">
      <Header />
      <main>
        <section className="hero">
          <div className="container">
            <h2>Little Lemon — Chicago</h2>
            <p>
              We are a family-owned Mediterranean restaurant focused on traditional recipes
              served with a modern twist.
            </p>
          </div>
        </section>

        <section id="booking" className="booking-section container">
          <BookingForm onSubmitBooking={handleBookingSubmit} />
        </section>
      </main>
      <Footer />
    </div>
  );
}