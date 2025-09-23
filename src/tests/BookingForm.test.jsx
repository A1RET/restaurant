import { render, screen, fireEvent, act } from "@testing-library/react";
import BookingForm from '../components/BookingForm';

test('check fields types', () => {
  const availableTimes = ['17:00', '17:30'];
  const dispatch = vitest.fn();

  render(<BookingForm availableTimes={availableTimes} dispatch={dispatch} onSubmit={dispatch}/>);

  const dateInput = screen.getByLabelText('Date');

  expect(dateInput).toBeInTheDocument();
  expect(dateInput.type).toBe('date');

  const timeInput = screen.getByLabelText('Time');

  expect(timeInput).toBeInTheDocument();
  expect(timeInput).toHaveAttribute('id', 'time');

  const numberOfGuestsInput = screen.getByLabelText('Number of guests');

  expect(numberOfGuestsInput).toBeInTheDocument();
  expect(numberOfGuestsInput.type).toBe('number');

  const occasionSelect = screen.getByLabelText('Occasion');

  expect(occasionSelect).toBeInTheDocument();
  expect(occasionSelect).toHaveAttribute('id', 'occasion');

});

test('form validation and submit button state', async () => {
  const availableTimes = ['17:00', '17:30'];
  const mockDispatch = vitest.fn();
  const mockOnDateChange = vitest.fn();

  render(
    <BookingForm
      availableTimes={availableTimes}
      onDateChange={mockOnDateChange}
      onSubmit={mockDispatch}
    />
  );

  const numberOfGuestsInput = screen.getByLabelText('Number of guests');
  const dateInput = screen.getByLabelText('Date');
  const submitButton = screen.getByRole('button', { name: /submit/i });

  // Initial state: Form should be valid, button enabled, no errors
  expect(submitButton).toBeEnabled();
  expect(screen.queryByText('Please enter a number between 1 and 10')).not.toBeInTheDocument();
  expect(screen.queryByText('Please choose a valid date')).not.toBeInTheDocument();

  // Test Number of Guests validation (less than min)
  await act(async () => {
    fireEvent.change(numberOfGuestsInput, { target: { value: '0' } });
    fireEvent.blur(numberOfGuestsInput);
  });
  expect(screen.getByText('Please enter a number between 1 and 10')).toBeInTheDocument();
  expect(submitButton).toBeDisabled();

  // Test Number of Guests validation (greater than max)
  await act(async () => {
    fireEvent.change(numberOfGuestsInput, { target: { value: '11' } });
    fireEvent.blur(numberOfGuestsInput);
  });
  expect(screen.getByText('Please enter a number between 1 and 10')).toBeInTheDocument();
  expect(submitButton).toBeDisabled();

  // Test Number of Guests validation (valid input)
  await act(async () => {
    fireEvent.change(numberOfGuestsInput, { target: { value: '5' } });
    fireEvent.blur(numberOfGuestsInput);
  });
  expect(screen.queryByText('Please enter a number between 1 and 10')).not.toBeInTheDocument();
  // Button should still be disabled if date is invalid, but current date is valid.
  // It should be enabled now.
  expect(submitButton).toBeEnabled();

  // Test Date validation (empty date)
  await act(async () => {
    fireEvent.change(dateInput, { target: { value: '' } });
    fireEvent.blur(dateInput);
  });
  expect(screen.getByText('Please choose a valid date')).toBeInTheDocument();
  expect(submitButton).toBeDisabled();

  // Test Date validation (valid date)
  const today = new Date().toISOString().split('T')[0];
  await act(async () => {
    fireEvent.change(dateInput, { target: { value: today } });
    fireEvent.blur(dateInput);
  });
  expect(screen.queryByText('Please choose a valid date')).not.toBeInTheDocument();
  expect(submitButton).toBeEnabled(); // All fields are now valid
});