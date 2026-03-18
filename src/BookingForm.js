import React, { useState } from "react";

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);

  const handleDateChange = (e) => {
    setDate(e.target.value);
    dispatch({ type: "UPDATE_TIMES" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!date || !time || guests < 1) {

      alert("Invalid input");
      return;
    }

    submitForm({ date, time, guests });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="date">Date</label>
      <input id="date" type="date" value={date} onChange={handleDateChange} required />

      <label htmlFor="time">Time</label>
      <select id="time" value={time} onChange={(e) => setTime(e.target.value)} required>
        <option value="">Select time</option>
        {availableTimes.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>

      <label htmlFor="guests">Guests</label>
      <input
        id="guests"
        type="number"
        min="1"
        max="10"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
      />

      <button type="submit">Book</button>
    </form>
  );
}

export default BookingForm;