import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./components/BookingForm";

test("renders the Reserve a Table heading", () => {
  render(<BookingForm />);
  const heading = screen.getByText(/Reserve a Table/i);
  expect(heading).toBeInTheDocument();
});

test("shows validation error when name is empty on submit", () => {
  render(<BookingForm />);
  const submitButton = screen.getByRole("button", { name: /Make Your Reservation/i });
  fireEvent.click(submitButton);
  expect(screen.getByText(/Please enter your full name/i)).toBeInTheDocument();
});

test("submits successfully with valid inputs", () => {
  render(<BookingForm />);
  fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Hatim Echouki" } });
  fireEvent.change(screen.getByLabelText(/Number of Guests/i), { target: { value: "4" } });
  fireEvent.click(screen.getByRole("button", { name: /Make Your Reservation/i }));
  expect(screen.getByText(/Reservation Confirmed!/i)).toBeInTheDocument();
});