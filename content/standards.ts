export interface Standard {
  id: string;
  order: string;
  name: string;
  test: string;
  measure: string;
  sector: string;
  failing: string;
  passing: string;
}

export const standards: Standard[] = [
  {
    id: "response",
    order: "01",
    name: "Response",
    test: "A customer's message is acknowledged on WhatsApp or by phone within 15 minutes, with a specific next step.",
    measure: "15 minutes",
    sector: "Benchmark scenario · private clinic",
    failing:
      "A patient asks about a consultation at 09:10. The reply arrives at 16:40 and says only: \"We will check and get back to you.\"",
    passing:
      "A patient asks about a consultation at 09:10. At 09:22 the patient receives the fee, the two days available and a number to text back.",
  },
  {
    id: "clarity",
    order: "02",
    name: "Clarity",
    test: "A first-time reader can state your price, what is included and how to book, within ten seconds.",
    measure: "10 seconds",
    sector: "Benchmark scenario · real estate brokerage",
    failing:
      "The listing page calls the apartment \"an exceptional opportunity in a prime location\" and asks the viewer to contact an agent for details.",
    passing:
      "The listing page shows the asking price, the service charge, the district, and one button that books a viewing.",
  },
  {
    id: "continuity",
    order: "03",
    name: "Continuity",
    test: "The second person to deal with a customer already knows what the first one promised.",
    measure: "No handover gaps",
    sector: "Benchmark scenario · hotel",
    failing:
      "A guest is promised a late checkout by the evening team. The morning team asks the guest to leave by 11:00.",
    passing:
      "The promise is written in the booking notes. The morning team confirms it without asking the guest to repeat the request.",
  },
  {
    id: "closing",
    order: "04",
    name: "Closing",
    test: "Every conversation ends with a named owner, a time, and no open question.",
    measure: "One name, one time",
    sector: "Benchmark scenario · restaurant and events",
    failing:
      "A planner asks about a private dinner for forty. The reply says the events team will confirm later. No name, no time.",
    passing:
      "The reply names the person handling the enquiry and gives the time the costed proposal will arrive.",
  },
  {
    id: "recovery",
    order: "05",
    name: "Recovery",
    test: "A complaint is acknowledged the same day, resolved within three days, and recorded for the next shift.",
    measure: "Three days",
    sector: "Benchmark scenario · hotel",
    failing:
      "A guest reports a noisy room at checkout. The complaint is noted in a notebook and not mentioned again.",
    passing:
      "The complaint is acknowledged before the guest leaves, the fix is agreed, and the note is read at the next shift briefing.",
  },
];
