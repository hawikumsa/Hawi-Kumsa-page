import { describe, expect, it } from "vitest";
import { computeMoney, formatMoney, moneyIsSupported, occupancyMidpoint } from "@/lib/money/money";
import type { BusinessInputs, SimulationResult } from "@/lib/types";

function simulationWithBooked(booked: number): SimulationResult {
  return {
    seed: "test",
    counts: {
      never_heard: 20,
      heard_not_booked: 40,
      booked_happy: booked,
      booked_unhappy: 0,
    },
    by_type: {
      international_visitor: { never_heard: 0, heard_not_booked: 0, booked_happy: 0, booked_unhappy: 0 },
      diaspora_family: { never_heard: 0, heard_not_booked: 0, booked_happy: 0, booked_unhappy: 0 },
      expat_resident: { never_heard: 0, heard_not_booked: 0, booked_happy: 0, booked_unhappy: 0 },
      business_or_event_buyer: { never_heard: 0, heard_not_booked: 0, booked_happy: 0, booked_unhappy: 0 },
      local_leisure_guest: { never_heard: 0, heard_not_booked: 0, booked_happy: 0, booked_unhappy: 0 },
    },
    dots: [],
    weights: {
      international_visitor: 0.25,
      diaspora_family: 0.2,
      expat_resident: 0.15,
      business_or_event_buyer: 0.25,
      local_leisure_guest: 0.15,
    },
    calibrated_on: null,
  };
}

const hotel: BusinessInputs = {
  name: "Sample Hotel A",
  type: "hotel",
  rooms: 40,
  price_or_spend: 90,
  currency: "USD",
  occupancy_band: "60_80",
  nights: 2,
  fb_spend_per_stay: 30,
};

const restaurant: BusinessInputs = {
  type: "restaurant",
  covers_per_day: 120,
  price_or_spend: 25,
  currency: "ETB",
  days_open_per_year: 360,
};

const realEstate: BusinessInputs = {
  type: "real_estate",
  deals_per_year: 12,
  price_or_spend: 250_000,
  currency: "ETB",
};

const eventVenue: BusinessInputs = {
  type: "event_venue",
  events_per_year: 40,
  price_or_spend: 150_000,
  currency: "ETB",
};

describe("formatMoney", () => {
  it("uses one symbol per currency", () => {
    expect(formatMoney(1234.6, "USD")).toBe("$1,235");
    expect(formatMoney(1234.6, "ETB")).toBe("ETB 1,235");
  });
});

describe("occupancyMidpoint", () => {
  it("defaults to the middle band when the band is missing or unknown", () => {
    expect(occupancyMidpoint(undefined)).toEqual({ value: 0.7, defaulted: true });
    expect(occupancyMidpoint("dont_know")).toEqual({ value: 0.7, defaulted: true });
    expect(occupancyMidpoint("under_40")).toEqual({ value: 0.3, defaulted: false });
  });
});

describe("computeMoney", () => {
  it("computes the hotel formulas from fixed inputs", () => {
    const money = computeMoney(hotel, simulationWithBooked(40), { rate: 120, date: "2026-12-06" });
    expect(money).not.toBeNull();
    if (!money) return;

    expect(money.value_per_booking).toBe(210);
    expect(money.value_if_all_booked).toBe(21000);
    expect(money.value_of_simulated_bookings).toBe(8400);
    expect(money.gap).toBe(12600);
    expect(money.annual_room_nights).toBe(10220);
    expect(money.annual_revenue).toBe(919800);
    expect(money.scale_1pct).toBe(9198);
    expect(money.scale_5pct).toBe(45990);
    expect(money.scale_10pct).toBe(91980);
    expect(money.occupancy_defaulted).toBe(false);
    expect(money.conversion?.target).toBe("ETB");
    expect(money.conversion?.annual_revenue).toBe(110376000);
  });

  it("flags a defaulted occupancy band", () => {
    const money = computeMoney(
      { ...hotel, occupancy_band: "dont_know" },
      simulationWithBooked(40),
      null,
    );
    expect(money?.occupancy_defaulted).toBe(true);
    expect(money?.occupancy_band_used).toBe("dont_know");
    expect(money?.conversion).toBeNull();
  });

  it("computes the restaurant formula and defaults the days open", () => {
    const money = computeMoney(
      { ...restaurant, days_open_per_year: undefined },
      simulationWithBooked(30),
      null,
    );
    expect(money?.value_per_booking).toBe(25);
    expect(money?.annual_revenue).toBe(120 * 360 * 25);
    expect(money?.days_open_per_year).toBe(360);
    expect(money?.annual_room_nights).toBeNull();
  });

  it("computes the real-estate deal formula", () => {
    const money = computeMoney(realEstate, simulationWithBooked(10), null);
    expect(money?.value_per_booking).toBe(250_000);
    expect(money?.annual_revenue).toBe(12 * 250_000);
    expect(money?.value_of_simulated_bookings).toBe(10 * 250_000);
    expect(money?.annual_room_nights).toBeNull();
  });

  it("computes the event-venue formula", () => {
    const money = computeMoney(eventVenue, simulationWithBooked(10), null);
    expect(money?.value_per_booking).toBe(150_000);
    expect(money?.annual_revenue).toBe(40 * 150_000);
    expect(money?.gap).toBe(90 * 150_000);
  });

  it("supports every business type and needs only the figures", () => {
    for (const business of [hotel, restaurant, realEstate, eventVenue]) {
      expect(moneyIsSupported(business)).toBe(true);
    }
    expect(moneyIsSupported(null)).toBe(false);
    expect(computeMoney(null, null, null)).toBeNull();
  });

  it("treats the gap as the value of guests who did not book", () => {
    const money = computeMoney(hotel, simulationWithBooked(0), null);
    expect(money?.gap).toBe(21000);
  });
});
