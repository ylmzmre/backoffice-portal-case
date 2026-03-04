export const processShiftData = (formData: any) => {
  const { date, startTime, endTime } = formData;
  
  const startStr = `${date} ${startTime}:00`;
  
  let endDate = date;
  if (endTime <= startTime) {
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);
    endDate = nextDay.toISOString().split('T')[0];
  }

  const endStr = `${endDate} ${endTime}:00`;

  return {
    ...formData,
    start: startStr,
    end: endStr,
  };
};