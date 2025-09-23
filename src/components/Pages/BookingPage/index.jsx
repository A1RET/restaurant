import { useReducer } from 'react';
import { fetchAPI, submitAPI } from '../../../utils/api';

import BookingForm from '../../BookingForm';

import './index.css';

function updateTimes(availableTimes, date)  {
  const response = fetchAPI(new Date(date));
  return (response.length !== 0) ? response : availableTimes;
}

function initializeTimes(initialAvailableTimes) {
  return [...initialAvailableTimes, ...fetchAPI(new Date())];
}

function BookingPage() {
  const [
    availableTimes,
    dispatchTimeUpdate
  ] = useReducer(updateTimes, [], initializeTimes);

  function submitForm(data) {
    const response = submitAPI();

    if (response) {
      console.log(data);

      return true;
    }

    return false;
  }

  return (
    <div className="booking-page">
      <BookingForm availableTimes={availableTimes} onDateChange={dispatchTimeUpdate} onSubmit={submitForm} />
    </div>
  )
}

export default BookingPage;