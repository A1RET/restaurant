import { useState } from 'react';
import FormField from '../Forms/FormField';

import './index.css';

function BookingForm() {
  const minimumDate = new Date().toISOString().split('T')[0];
  const availableTimes = [
    '17:00',
    '17:30',
    '18:00',
    '18:30',
    '19:00',
    '19:30',
    '20:00',
    '20:30',
    '21:00',
    '21:30',
  ];
  const minimumNumberOfGuests = 1;
  const maximumNumberOfGuests = 10;
  const occasions = ['Birthday', 'Anniversary'];

  const [formSent, setFormSent] = useState(false);
  const [date, setDate] = useState(minimumDate);
  const [time, setTime] = useState(availableTimes[0]);
  const [
    numberOfGuests,
    setNumberGuests
  ] = useState(minimumNumberOfGuests);
  const [occasion, setOccasion] = useState(occasions[0]);

  const [errors, setErrors] = useState({
    date: false,
    time: false,
    numberOfGuests: false,
    occasion: false,
  });

  const handleDateChange = e => {
    const date = e.target.value;
    setErrors(prevErrors => ({
      ...prevErrors,
      date: date === '',
    }));
    setDate(date);
  };

  const handleTimeChange = e => {
    const time = e.target.value;
    setErrors(prevErrors => ({
      ...prevErrors,
      time: time === '',
    }));
    setTime(time);
  };

  const isFormValid = () => {
    return Object.values(errors).every(error => !error);
  }

  const handleFormSubmit = e => {
    e.preventDefault();
    console.log({ date, time, numberOfGuests, occasion, });

    setFormSent(true);
  };

  const bookConfirmed = () => (
    <div className="booking-form booking-form--confirmed container">
      <h2 className="h2">Your reservation has been confirmed.</h2>
      <p>You will receive an email with all the details.</p>
    </div>
  );

  return formSent ? bookConfirmed() : (
    <section className="booking-form">
      <div className="booking-form__header">
        <h2 className="h2 booking-form__title container">Table reservation</h2>
      </div>
      <div className="container">
        <form className="booking-form__form" onSubmit={handleFormSubmit}>
          <FormField label="Date" id="date" hasError={errors.date} errorMessage="Please choose a valid date">
            <input type="date" id="date" name="date" min={minimumDate} value={date} required={true}
              onChange={handleDateChange} />
          </FormField>
          <FormField
            label="Time"
            id="time"
            hasError={errors.time}
            errorMessage="Please choose a valid time"
          >
            <select
              id="time"
              name="time"
              value={time}
              required={true}
              onChange={handleTimeChange}
            >
              {availableTimes.map(times =>
                <option data-testid="booking-time-option" key={times}>
                  {times}
                </option>
              )}
            </select>
          </FormField>
          <FormField
            label="Number of guests"
            id="number-guests"
            hasError={errors.numberOfGuests}
            errorMessage="Please enter a number between 1 and 10"
          >
            <input
              type="number"
              id="number-guests"
              name="number-guests"
              value={numberOfGuests}
              min={minimumNumberOfGuests}
              max={maximumNumberOfGuests}
              required={true}
              onChange={e => setNumberGuests(e.target.value)}
            />
          </FormField>
          <FormField
            label="Occasion"
            id="occasion"
            hasError={errors.occasion}
            errorMessage="Please choose a valid occasion"
          >
            <select
              id="occasion"
              name="occasion"
              value={occasion}
              required={true}
              onChange={e => setOccasion(e.target.value)}
            >
              {occasions.map(occasion =>
                <option data-testid="booking-occasion-option" key={occasion}>
                  {occasion}
                </option>
              )}
            </select>
          </FormField>
          <button className="button-primary" type="submit" disabled={!isFormValid()}>
            Submit
          </button>
        </form>
      </div>
    </section>);
}

export default BookingForm;