export const firstDepartureTime = (
  departures: { startDate: Date }[],
) => Math.min(...departures.map((departure) => +new Date(departure.startDate)));

export const byFirstDeparture = <
  T extends { data: { departures: { startDate: Date }[] } },
>(
  a: T,
  b: T,
) => firstDepartureTime(a.data.departures) - firstDepartureTime(b.data.departures);
