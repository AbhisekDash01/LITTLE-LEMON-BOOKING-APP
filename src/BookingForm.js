import React, { useState } from "react";

function BookingForm({ submitForm }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date || !time || guests < 1) {
      alert("Please fill all fields correctly");
      return;
    }

    submitForm({ date, time, guests });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      
      <div>
        <label htmlFor="date">Choose Date:</label>
        <br />
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <br />

      <div>
        <label htmlFor="time">Choose Time:</label>
        <br />
        <select
          id="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        >
          <option value="">Select time</option>
          <option>17:00</option>
          <option>18:00</option>
          <option>19:00</option>
          <option>20:00</option>
        </select>
      </div>

      <br />

      <div>
        <label htmlFor="guests">Number of Guests:</label>
        <br />
        <input
          id="guests"
          type="number"
          min="1"
          max="10"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />
      </div>

      <br />

      <button type="submit">Book Table</button>
    </form>
  );
}

export default BookingForm;