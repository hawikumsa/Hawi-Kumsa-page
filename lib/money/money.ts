import type {
  BusinessInputs,
  Currency,
  MoneyResult,
  OccupancyBand,
  SimulationResult,
} from "@/lib/types";

export const OCCUPANCY_MIDPOINTS: Record<Exclude<OccupancyBand, "dont_know">, number> =
  {
    under_40: 0.3,
    "40_60": 0.5,
    "60_80": 0.7,
    over_80: 0.85,
  };

export const DEFAULT_DAYS_OPEN = 360;

export function occupancyMidpoint(band: OccupancyBand | undefined): {
  value: number;
  defaulted: boolean;
} {
  if (!band) return { value: 0.7, defaulted: true };
  if (band === "dont_know") return { value: 0.7, defaulted: true };
  return { value: OCCUPANCY_MIDPOINTS[band], defaulted: false };
}

export function formatMoney(value: number, currency: Currency): string {
  const rounded = Math.round(value);
  const formatted = new Intl.NumberFormat("en-GB", {
    maximumFractionDigits: 0,
  }).format(rounded);
  if (currency === "ETB") return `ETB ${formatted}`;
  return `$${formatted}`;
}

export function moneyIsSupported(business: BusinessInputs | null): boolean {
  return business !== null;
}

export function computeMoney(
  business: BusinessInputs | null,
  simulation: SimulationResult | null,
  rateSource: { rate: number; date: string } | null,
): MoneyResult | null {
  if (!business) return null;

  const currency = business.currency;
  const price = business.price_or_spend;

  let valuePerBooking = 0;
  let annualRevenue = 0;
  let annualRoomNights: number | null = null;
  let occupancyBandUsed: OccupancyBand | null = null;
  let occupancyDefaulted = false;
  let daysOpen: number | null = null;

  if (business.type === "hotel") {
    const nights = business.nights && business.nights > 0 ? business.nights : 1;
    const fb = business.fb_spend_per_stay ?? 0;
    valuePerBooking = price * nights + fb;

    const occupancy = occupancyMidpoint(business.occupancy_band);
    occupancyBandUsed = business.occupancy_band ?? "dont_know";
    occupancyDefaulted = occupancy.defaulted;
    annualRoomNights =
      (business.rooms ?? 0) * occupancy.value * 365;
    annualRevenue = annualRoomNights * price;
  } else if (business.type === "real_estate") {
    valuePerBooking = price;
    annualRevenue = (business.deals_per_year ?? 0) * price;
  } else if (business.type === "event_venue") {
    valuePerBooking = price;
    annualRevenue = (business.events_per_year ?? 0) * price;
  } else {
    valuePerBooking = price;
    daysOpen = business.days_open_per_year ?? DEFAULT_DAYS_OPEN;
    annualRevenue =
      (business.covers_per_day ?? 0) * daysOpen * price;
  }

  const booked = simulation
    ? simulation.counts.booked_happy + simulation.counts.booked_unhappy
    : 0;

  const valueIfAllBooked = 100 * valuePerBooking;
  const valueOfSimulatedBookings = booked * valuePerBooking;
  const gap = (100 - booked) * valuePerBooking;

  const scale1 = Math.round(annualRevenue * 0.01);
  const scale5 = Math.round(annualRevenue * 0.05);
  const scale10 = Math.round(annualRevenue * 0.1);

  const formatted = {
    value_per_booking: formatMoney(valuePerBooking, currency),
    value_if_all_booked: formatMoney(valueIfAllBooked, currency),
    value_of_simulated_bookings: formatMoney(valueOfSimulatedBookings, currency),
    gap: formatMoney(gap, currency),
    annual_revenue: formatMoney(annualRevenue, currency),
    scale_1pct: formatMoney(scale1, currency),
    scale_5pct: formatMoney(scale5, currency),
    scale_10pct: formatMoney(scale10, currency),
  };

  /* The rate is birr per US dollar, so the conversion direction depends on
     the currency the business was entered in. */
  const target: Currency = currency === "ETB" ? "USD" : "ETB";
  const convert = (value: number) =>
    currency === "ETB"
      ? Math.round(value / (rateSource?.rate ?? 1))
      : Math.round(value * (rateSource?.rate ?? 1));

  const conversion =
    rateSource && rateSource.rate > 0
      ? {
          target,
          rate: rateSource.rate,
          date: rateSource.date,
          scale_1pct: convert(scale1),
          annual_revenue: convert(annualRevenue),
        }
      : null;

  return {
    currency,
    value_per_booking: Math.round(valuePerBooking),
    value_if_all_booked: Math.round(valueIfAllBooked),
    value_of_simulated_bookings: Math.round(valueOfSimulatedBookings),
    gap: Math.round(gap),
    annual_revenue: Math.round(annualRevenue),
    annual_room_nights:
      annualRoomNights === null ? null : Math.round(annualRoomNights),
    scale_1pct: scale1,
    scale_5pct: scale5,
    scale_10pct: scale10,
    occupancy_band_used: occupancyBandUsed,
    occupancy_defaulted: occupancyDefaulted,
    days_open_per_year: daysOpen,
    formatted,
    conversion,
  };
}
