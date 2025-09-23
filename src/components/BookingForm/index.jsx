import { useState } from 'react';
import FormField from '../Forms/FormField';

import './index.css';

function BookingForm({
  availableTimes,
  onDateChange,
  onSubmit
}) {
  const minimumDate = new Date().toISOString().split('T')[0];

  const minimumNumberOfGuests = 1;
  const maximumNumberOfGuests = 10;
  const occasions = ['Birthday', 'Anniversary'];

  const [formData, setFormData] = useState({
    date: minimumDate,
    time: availableTimes[0],
    guests: minimumNumberOfGuests,
    occasion: occasions[0],
  });

  const [errors, setErrors] = useState({
    date: false,
    time: false,
    guests: false,
    occasion: false,
  });

  const handleFieldChange = e => {
    const field = e.target.name;
    const value = e.target.value;
    setFormData(prevFormData => ({
      ...prevFormData,
      [field]: value,
    }));

    let isFieldValid = value === '';
    if (field === 'date') {
      isFieldValid = value === '' || value < minimumDate;
    }
    if (field === 'guests') {
      isFieldValid = value === '' || value > maximumNumberOfGuests || value < minimumNumberOfGuests;
    }
    if (field === 'time') {
      isFieldValid = value === '' || availableTimes.includes(value);
    }
    if (field === 'occasion') {
      isFieldValid = value === '' || occasions.includes(value);
    }

    setErrors(prevErrors => ({
      ...prevErrors,
      [field]: isFieldValid,
    }));

    isFormValid()
  };

  const isFormValid = () => {
    return Object.values(errors).every(error => !error);
  }

  const handleFormSubmit = e => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <section className="booking-form">
      <div className="booking-form__header">
        <h2 className="h2 booking-form__title container">Table reservation</h2>
      </div>
      <div className="container">
        <form className="booking-form__form" onSubmit={handleFormSubmit}>
          <FormField label="Date" id="date" hasError={errors.date} errorMessage="Please choose a valid date">
            <input type="date" id="date" name="date" min={minimumDate} value={formData.date} required={true}
              onChange={handleFieldChange} />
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
              value={formData.time}
              required={true}
              onChange={handleFieldChange}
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
            id="guests"
            hasError={errors.guests}
            errorMessage="Please enter a number between 1 and 10"
          >
            <input
              type="number"
              id="guests"
              name="guests"
              value={formData.guests}
              min={minimumNumberOfGuests}
              max={maximumNumberOfGuests}
              required={true}
              onChange={handleFieldChange}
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
              value={formData.occasion}
              required={true}
              onChange={handleFieldChange}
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