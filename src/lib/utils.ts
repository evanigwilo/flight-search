import { AmadeusFlight } from "./api";

export function getCheapest(flights: AmadeusFlight[]) {
  return flights.reduce((a, b) => (a.price < b.price ? a : b));
}

export function getFastest(flights: AmadeusFlight[]) {
  return flights.reduce((a, b) => (a.durationMin < b.durationMin ? a : b));
}

export function getBestValue(flights: AmadeusFlight[]) {
  return flights.reduce((a, b) =>
    a.price / a.durationMin < b.price / b.durationMin ? a : b
  );
}
