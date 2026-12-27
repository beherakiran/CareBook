// Slots store the date and an "HH:mm" time separately. Times are in India time (IST).
export const getSlotDateTime = (date, time) => {
  const slotDate = new Date(date);
  if (isNaN(slotDate)) return slotDate;

  return new Date(`${slotDate.toISOString().slice(0, 10)}T${time}:00+05:30`);
};
