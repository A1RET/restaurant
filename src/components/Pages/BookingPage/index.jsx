import { useReducer } from 'react';

import BookingForm from '../../BookingForm';

import './index.css';

const timesOptions = [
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

function updateTimes(availableTimes)  {
  return  availableTimes;
}

function initializeTimes(initialAvailableTimes) {
  return [...initialAvailableTimes];
}

function BookingPage() {
  const [
    availableTimes,
    dispatchTimeUpdate
  ] = useReducer(updateTimes, timesOptions, initializeTimes);

  return (
    <div className="booking-page">
      <BookingForm availableTimes={availableTimes} onDateChange={dispatchTimeUpdate}/>
    </div>
  )
}

export default BookingPage;