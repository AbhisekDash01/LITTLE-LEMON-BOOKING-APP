import React, { useState } from "react";
import BookingForm from "./BookingForm";

function BookingPage() {
  const [submitted, setSubmitted] = useState(false);

  const submitForm = (formData) => {
    console.log(formData);
    setSubmitted(true);
  };

  return (
    <div style={{ textAlign: "center" }}>
      {!submitted ? (
        <BookingForm submitForm={submitForm} />
      ) : (
        <h2>Booking Confirmed ✅</h2>
      )}
    </div>
  );
}

export default BookingPage;