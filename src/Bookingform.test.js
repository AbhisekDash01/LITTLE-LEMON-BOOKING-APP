import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("renders form labels", () => {
  render(
    <BookingForm
      availableTimes={["17:00"]}
      dispatch={() => {}}
      submitForm={() => {}}
    />
  );

  expect(screen.getByText(/Date/i)).toBeInTheDocument();
  expect(screen.getByText(/Time/i)).toBeInTheDocument();
  expect(screen.getByText(/Guests/i)).toBeInTheDocument();
});