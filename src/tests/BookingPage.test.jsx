import { updateTimes, initializeTimes } from '../components/Pages/BookingPage';

test('should have one or more available booking time options', async () => {

  const initialTimes = [];
  const initializedTimes =  initializeTimes(initialTimes)

  expect(initializedTimes.length).greaterThanOrEqual(1);

  const updatedTimes = updateTimes(initializedTimes, new Date());
  expect(updatedTimes.length).greaterThanOrEqual(1);
});
