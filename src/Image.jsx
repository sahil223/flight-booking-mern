import React, { useState } from "react";
import "./Image.css";

const Image = () => {
  const [tripType, setTripType] = useState("Round trip");
  const [from, setFrom] = useState("New Delhi (DEL)");
  const [to, setTo] = useState("Mumbai (BOM)");
  const [message, setMessage] = useState("");

  const swapLocations = () => {
    setFrom(to);
    setTo(from);
  };

  const searchFlights = (event) => {
    event.preventDefault();
    setMessage(`Searching flights from ${from} to ${to}…`);
  };

  return (
    <section className="hero-image">
      <img
        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80"
        alt="Airplane flying in the sky"
      />

      <div className="hero-overlay">
        <p className="image-kicker">YOUR NEXT ADVENTURE STARTS HERE</p>
        <h1>Explore The World</h1>
        <p>Book your next flight with FlyEasy</p>
      </div>

      <form className="flight-booking" onSubmit={searchFlights}>
        <div className="trip-options">
          {["Round trip", "One way", "Multi-city"].map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="tripType"
                value={option}
                checked={tripType === option}
                onChange={() => setTripType(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>

        <div className="booking-fields">
          <label>
            <span>FROM</span>
            <input value={from} onChange={(event) => setFrom(event.target.value)} aria-label="Flying from" />
          </label>
          <button className="swap-locations" type="button" onClick={swapLocations} aria-label="Swap locations">⇄</button>
          <label>
            <span>TO</span>
            <input value={to} onChange={(event) => setTo(event.target.value)} aria-label="Flying to" />
          </label>
          <label>
            <span>DEPARTURE</span>
            <input type="date" defaultValue="2026-08-18" aria-label="Departure date" />
          </label>
          <label>
            <span>{tripType === "One way" ? "TRAVELLERS" : "RETURN"}</span>
            {tripType === "One way" ? (
              <select defaultValue="1 Traveller" aria-label="Travellers"><option>1 Traveller</option><option>2 Travellers</option><option>3 Travellers</option></select>
            ) : (
              <input type="date" defaultValue="2026-08-25" aria-label="Return date" />
            )}
          </label>
          <label>
            <span>TRAVELLERS & CLASS</span>
            <select defaultValue="1 Traveller, Economy" aria-label="Travellers and class"><option>1 Traveller, Economy</option><option>2 Travellers, Economy</option><option>1 Traveller, Business</option></select>
          </label>
          <button className="find-flights" type="submit">Search Flights <span>→</span></button>
        </div>
        {message && <p className="booking-message" role="status">✓ {message}</p>}
      </form>
    </section>
  );
};

export default Image;