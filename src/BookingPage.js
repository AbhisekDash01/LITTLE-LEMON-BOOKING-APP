import React, { useReducer, useState } from "react";
import BookingForm from "./BookingForm";

const availableTimesReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      return ["17:00", "18:00", "19:00", "20:00"];
    default:
      return state;
  }
};

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(
    availableTimesReducer,
    ["17:00", "18:00"]
  );

  const [submitted, setSubmitted] = useState(false);

  const submitForm = (formData) => {
    console.log(formData);
    setSubmitted(true);
  };

  return (
    <div>
      {!submitted ? (
        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
          submitForm={submitForm}
        />
      ) : (
        <h2>Booking Confirmed ✅</h2>
      )}
    </div>
  );
}

export default BookingPage;