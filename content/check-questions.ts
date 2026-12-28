import type { Question } from "@/content/pillars";
import type { BusinessType } from "@/lib/types";

const hotel: Question[] = [
  {
    id: "q1",
    pillar: "one_clear_story",
    text: "Does your hotel describe itself the same way on every page and profile?",
    explanation:
      "Guests notice when the name, the category and the promises change from one place to the next.",
  },
  {
    id: "q2",
    pillar: "one_clear_story",
    text: "Are your star rating, room count and location written the same way everywhere they appear?",
    explanation: "Inconsistency makes a careful visitor wonder which version is true.",
  },
  {
    id: "q3",
    pillar: "online_first_impression",
    text: "Can a first-time visitor find your address, a map and a WhatsApp chat in under 30 seconds?",
    explanation: "Most booking decisions happen before a guest calls.",
  },
  {
    id: "q4",
    pillar: "online_first_impression",
    text: "Do your room rates use one currency and one symbol across the whole site?",
    explanation: "Mixed currencies make a rate impossible to trust.",
  },
  {
    id: "q5",
    pillar: "reviews_reputation",
    text: "Have you claimed and completed your TripAdvisor and Google listings?",
    explanation: "Guests check these two listings before they book.",
  },
  {
    id: "q6",
    pillar: "reviews_reputation",
    text: "Do you reply to every review within 48 hours?",
    explanation: "A reply shows that someone is listening.",
  },
  {
    id: "q7",
    pillar: "pricing_bookings",
    text: "Do you publish a rate for at least three types of stay, such as business, leisure and long stay?",
    explanation: "Clear rates reduce the number of questions a guest must ask.",
  },
  {
    id: "q8",
    pillar: "pricing_bookings",
    text: "Do you know what share of your bookings come directly from guests, not from booking websites?",
    explanation: "Direct bookings are usually the most valuable, and you need to know your share.",
  },
  {
    id: "q9",
    pillar: "food_menu",
    text: "Is every menu and room-service price in one currency, with no duplicates across menus?",
    explanation: "Two prices for one dish makes a guest suspicious of everything else.",
  },
  {
    id: "q10",
    pillar: "food_menu",
    text: "Does every dish on your menus show allergens or dietary information?",
    explanation: "Guests with allergies or dietary needs need this before they order.",
  },
  {
    id: "q11",
    pillar: "guest_experience",
    text: "Is there a written check-in and room-standard routine that every shift follows?",
    explanation: "Without a written routine, every shift does it differently.",
  },
  {
    id: "q12",
    pillar: "guest_experience",
    text: "Is there a written complaint routine that staff use the same day?",
    explanation:
      "A complaint handled the same day is usually forgotten. One left overnight is remembered.",
  },
  {
    id: "q13",
    pillar: "team_ownership",
    text: "Does one named person own the menus, the events calendar and the website wording?",
    explanation: "When nobody owns them, they drift apart.",
  },
  {
    id: "q14",
    pillar: "team_ownership",
    text: "Has your team had service training in the last twelve months?",
    explanation: "Standards fade without refreshers.",
  },
  {
    id: "q15",
    pillar: "systems_numbers",
    text: "Can you produce last month's occupancy, average room rate and booking sources within two days?",
    explanation: "You cannot improve what you cannot measure.",
  },
  {
    id: "q16",
    pillar: "systems_numbers",
    text: "Are your guest and corporate contacts kept in one system, not in spreadsheets and phones?",
    explanation: "Repeat business depends on knowing who your guests are.",
  },
];

const restaurant: Question[] = [
  {
    id: "q1",
    pillar: "one_clear_story",
    text: "Does your restaurant describe its cuisine and price level the same way on every page and profile?",
    explanation: "A diner should meet the same place in every search result.",
  },
  {
    id: "q2",
    pillar: "one_clear_story",
    text: "Are your cuisine, opening hours and location written the same way everywhere they appear?",
    explanation: "Old hours and old descriptions send diners to the wrong decision.",
  },
  {
    id: "q3",
    pillar: "online_first_impression",
    text: "Can a first-time visitor find your address, a map and a WhatsApp chat in under 30 seconds?",
    explanation: "Most diners choose from a phone, often while walking.",
  },
  {
    id: "q4",
    pillar: "online_first_impression",
    text: "Do your menu prices use one currency and one symbol across the whole site?",
    explanation: "Mixed currencies make a menu impossible to compare.",
  },
  {
    id: "q5",
    pillar: "reviews_reputation",
    text: "Have you claimed and completed your Google and TripAdvisor listings?",
    explanation: "These are the two places most diners check first.",
  },
  {
    id: "q6",
    pillar: "reviews_reputation",
    text: "Do you reply to every review within 48 hours, including the critical ones?",
    explanation: "The reply to a bad review is read by the next ten diners.",
  },
  {
    id: "q7",
    pillar: "pricing_bookings",
    text: "Do you publish prices for at least three kinds of visit, such as lunch, dinner and groups?",
    explanation: "A diner planning a group visit needs a number before calling.",
  },
  {
    id: "q8",
    pillar: "pricing_bookings",
    text: "Do you know what share of your covers come directly, not through delivery apps or booking platforms?",
    explanation: "Direct covers carry a different cost, and you need to know the share.",
  },
  {
    id: "q9",
    pillar: "food_menu",
    text: "Is every dish priced once, in one currency, with no duplicates across menus?",
    explanation: "Two menus with two prices make a diner doubt the bill.",
  },
  {
    id: "q10",
    pillar: "food_menu",
    text: "Does every dish show allergens or dietary information?",
    explanation: "A diner with a dietary need cannot say yes without it.",
  },
  {
    id: "q11",
    pillar: "guest_experience",
    text: "Is there a written opening, service and closing routine that every shift follows?",
    explanation: "Without a written routine, the room feels different on every shift.",
  },
  {
    id: "q12",
    pillar: "guest_experience",
    text: "Is there a written complaint or refund routine that staff use the same day?",
    explanation: "A complaint handled at the table rarely becomes a review.",
  },
  {
    id: "q13",
    pillar: "team_ownership",
    text: "Does one named person own the menu, the events calendar and the website wording?",
    explanation: "When nobody owns them, the menu and the site drift apart.",
  },
  {
    id: "q14",
    pillar: "team_ownership",
    text: "Has your team had service training in the last twelve months?",
    explanation: "Standards fade without refreshers.",
  },
  {
    id: "q15",
    pillar: "systems_numbers",
    text: "Can you produce last month's covers, average spend and booking sources within two days?",
    explanation: "You cannot improve what you cannot measure.",
  },
  {
    id: "q16",
    pillar: "systems_numbers",
    text: "Are your guest and supplier contacts kept in one system, not in spreadsheets and phones?",
    explanation: "Repeat diners depend on being recognised.",
  },
];

const clinic: Question[] = [
  {
    id: "q1",
    pillar: "one_clear_story",
    text: "Does your practice describe what it does the same way on every page and profile?",
    explanation: "A patient should meet the same description in every search result.",
  },
  {
    id: "q2",
    pillar: "one_clear_story",
    text: "Are the service names, practitioner qualifications and location written the same way everywhere they appear?",
    explanation: "Patients compare credentials closely, and small differences raise doubt.",
  },
  {
    id: "q3",
    pillar: "online_first_impression",
    text: "Can a first-time patient find your address, a map and a WhatsApp chat in under 30 seconds?",
    explanation: "Most patients decide before they call the practice.",
  },
  {
    id: "q4",
    pillar: "online_first_impression",
    text: "Do your fees use one currency and one symbol across the whole site?",
    explanation: "A fee that changes format cannot be planned for.",
  },
  {
    id: "q5",
    pillar: "reviews_reputation",
    text: "Have you claimed and completed your Google listing and any directory your profession uses?",
    explanation: "Patients check the public record before they trust a practice.",
  },
  {
    id: "q6",
    pillar: "reviews_reputation",
    text: "Do you reply to every review within 48 hours, within the rules your profession sets?",
    explanation: "A careful reply shows the practice is attentive and discreet.",
  },
  {
    id: "q7",
    pillar: "pricing_bookings",
    text: "Do you publish fees for at least three kinds of visit, such as first consultation, follow-up and package?",
    explanation: "A patient who cannot estimate the fee will often postpone.",
  },
  {
    id: "q8",
    pillar: "pricing_bookings",
    text: "Do you know what share of appointments are booked directly, not through referral platforms?",
    explanation: "Direct appointments are the ones you can build a relationship with.",
  },
  {
    id: "q9",
    pillar: "food_menu",
    text: "Is every service priced once, in one currency, with no duplicates across pages?",
    explanation: "Two prices for one service make a patient doubt the whole fee list.",
  },
  {
    id: "q10",
    pillar: "food_menu",
    text: "Does every service page state what the fee includes, who performs it and what preparation it needs?",
    explanation: "Patients need these three facts before they book.",
  },
  {
    id: "q11",
    pillar: "guest_experience",
    text: "Is there a written arrival, consultation and follow-up routine that every practitioner follows?",
    explanation: "Without a written routine, the visit depends on who is on duty.",
  },
  {
    id: "q12",
    pillar: "guest_experience",
    text: "Is there a written complaint and recall routine that staff use the same day?",
    explanation: "A concern handled the same day rarely becomes a public complaint.",
  },
  {
    id: "q13",
    pillar: "team_ownership",
    text: "Does one named person own the service list, the clinic calendar and the website wording?",
    explanation: "When nobody owns them, the service list and the site drift apart.",
  },
  {
    id: "q14",
    pillar: "team_ownership",
    text: "Has your team had patient-service training in the last twelve months?",
    explanation: "Standards fade without refreshers.",
  },
  {
    id: "q15",
    pillar: "systems_numbers",
    text: "Can you produce last month's appointments, no-show rate and referral sources within two days?",
    explanation: "You cannot improve what you cannot measure.",
  },
  {
    id: "q16",
    pillar: "systems_numbers",
    text: "Are patient records and enquiries kept in one system that meets your professional rules?",
    explanation: "Good records protect the patient and the practice.",
  },
];

const realEstate: Question[] = [
  {
    id: "q1",
    pillar: "one_clear_story",
    text: "Does your business describe itself the same way on every page, portal and profile?",
    explanation: "A buyer should meet the same company in every listing.",
  },
  {
    id: "q2",
    pillar: "one_clear_story",
    text: "Are your project names, unit types and location written the same way everywhere they appear?",
    explanation: "Different names for one project make a buyer suspect a different project.",
  },
  {
    id: "q3",
    pillar: "online_first_impression",
    text: "Can a first-time buyer find your office, a map and a WhatsApp chat in under 30 seconds?",
    explanation: "Most buyers shortlist from a phone before they visit.",
  },
  {
    id: "q4",
    pillar: "online_first_impression",
    text: "Do your prices use one currency and one symbol across the whole site?",
    explanation: "Diaspora buyers compare across currencies, and a mixed list loses trust.",
  },
  {
    id: "q5",
    pillar: "reviews_reputation",
    text: "Have you claimed and completed your Google listing and your main portal profiles?",
    explanation: "Buyers check the public record before they enquire.",
  },
  {
    id: "q6",
    pillar: "reviews_reputation",
    text: "Do you reply to every review and enquiry within 48 hours?",
    explanation: "A buyer who waits two days is often already talking to someone else.",
  },
  {
    id: "q7",
    pillar: "pricing_bookings",
    text: "Do you publish prices or price ranges for at least three kinds of buyer, such as first home, family and investor?",
    explanation: "A range removes the first objection before the call.",
  },
  {
    id: "q8",
    pillar: "pricing_bookings",
    text: "Do you know what share of enquiries come directly, not through listing portals?",
    explanation: "Direct enquiries are the ones where you control the conversation.",
  },
  {
    id: "q9",
    pillar: "food_menu",
    text: "Is every unit or service priced once, in one currency, with no duplicates across pages?",
    explanation: "Two prices for one unit make a buyer doubt every other number.",
  },
  {
    id: "q10",
    pillar: "food_menu",
    text: "Does every listing state what is included, the payment plan and the handover date?",
    explanation: "These three facts decide whether a buyer keeps reading.",
  },
  {
    id: "q11",
    pillar: "guest_experience",
    text: "Is there a written enquiry, viewing and follow-up routine that every agent follows?",
    explanation: "Without a written routine, every agent gives a different answer.",
  },
  {
    id: "q12",
    pillar: "guest_experience",
    text: "Is there a written complaint and escalation routine that staff use the same day?",
    explanation: "A concern handled the same day rarely becomes a public complaint.",
  },
  {
    id: "q13",
    pillar: "team_ownership",
    text: "Does one named person own the listings, the viewing calendar and the website wording?",
    explanation: "When nobody owns them, old listings stay online for months.",
  },
  {
    id: "q14",
    pillar: "team_ownership",
    text: "Has your team had client-service training in the last twelve months?",
    explanation: "Standards fade without refreshers.",
  },
  {
    id: "q15",
    pillar: "systems_numbers",
    text: "Can you produce last month's enquiries, viewings and sales pipeline within two days?",
    explanation: "You cannot improve what you cannot measure.",
  },
  {
    id: "q16",
    pillar: "systems_numbers",
    text: "Are buyer and tenant contacts kept in one system, not in spreadsheets and phones?",
    explanation: "A buyer who has to repeat their details starts to doubt the process.",
  },
];

const eventVenue: Question[] = [
  {
    id: "q1",
    pillar: "one_clear_story",
    text: "Does your venue describe itself the same way on every page and profile?",
    explanation: "An organiser should meet the same venue in every search result.",
  },
  {
    id: "q2",
    pillar: "one_clear_story",
    text: "Are your capacity, room names and location written the same way everywhere they appear?",
    explanation: "A capacity that changes between pages decides whether an organiser calls.",
  },
  {
    id: "q3",
    pillar: "online_first_impression",
    text: "Can a first-time organiser find your address, a map and a WhatsApp chat in under 30 seconds?",
    explanation: "Most organisers shortlist venues from a phone.",
  },
  {
    id: "q4",
    pillar: "online_first_impression",
    text: "Do your hire rates use one currency and one symbol across the whole site?",
    explanation: "Mixed currencies make a budget impossible to build.",
  },
  {
    id: "q5",
    pillar: "reviews_reputation",
    text: "Have you claimed and completed your Google listing and your event directory entries?",
    explanation: "Organisers check the public record before they visit.",
  },
  {
    id: "q6",
    pillar: "reviews_reputation",
    text: "Do you reply to every review and enquiry within 48 hours?",
    explanation: "An organiser with a date to fill cannot wait.",
  },
  {
    id: "q7",
    pillar: "pricing_bookings",
    text: "Do you publish rates for at least three kinds of event, such as meeting, wedding and conference?",
    explanation: "A published rate removes the first objection before the call.",
  },
  {
    id: "q8",
    pillar: "pricing_bookings",
    text: "Do you know what share of bookings come directly, not through event platforms?",
    explanation: "Direct bookings are the ones where you control the terms.",
  },
  {
    id: "q9",
    pillar: "food_menu",
    text: "Is every package priced once, in one currency, with no duplicates across pages?",
    explanation: "Two prices for one package make an organiser doubt the whole quote.",
  },
  {
    id: "q10",
    pillar: "food_menu",
    text: "Does every package state what is included, the minimum spend and the cancellation terms?",
    explanation: "An organiser has to answer to a committee, so the detail matters.",
  },
  {
    id: "q11",
    pillar: "guest_experience",
    text: "Is there a written set-up, event-day and close-down routine that every shift follows?",
    explanation: "Without a written routine, the room is set up differently every time.",
  },
  {
    id: "q12",
    pillar: "guest_experience",
    text: "Is there a written complaint and recovery routine that staff use the same day?",
    explanation: "A problem handled on the day rarely reaches the reviews.",
  },
  {
    id: "q13",
    pillar: "team_ownership",
    text: "Does one named person own the packages, the events calendar and the website wording?",
    explanation: "When nobody owns them, the calendar and the site drift apart.",
  },
  {
    id: "q14",
    pillar: "team_ownership",
    text: "Has your team had event-service training in the last twelve months?",
    explanation: "Standards fade without refreshers.",
  },
  {
    id: "q15",
    pillar: "systems_numbers",
    text: "Can you produce last month's enquiries, confirmed events and average spend within two days?",
    explanation: "You cannot improve what you cannot measure.",
  },
  {
    id: "q16",
    pillar: "systems_numbers",
    text: "Are organiser and supplier contacts kept in one system, not in spreadsheets and phones?",
    explanation: "Repeat organisers depend on being remembered.",
  },
];

const other: Question[] = [
  {
    id: "q1",
    pillar: "one_clear_story",
    text: "Does your business describe itself the same way on every page and profile?",
    explanation: "Customers notice when the name and the promises change from one place to the next.",
  },
  {
    id: "q2",
    pillar: "one_clear_story",
    text: "Are your category, key details and location written the same way everywhere they appear?",
    explanation: "Inconsistency makes a careful customer wonder which version is true.",
  },
  {
    id: "q3",
    pillar: "online_first_impression",
    text: "Can a first-time customer find your address, a map and a WhatsApp chat in under 30 seconds?",
    explanation: "Most decisions happen before a customer calls.",
  },
  {
    id: "q4",
    pillar: "online_first_impression",
    text: "Do your prices use one currency and one symbol across the whole site?",
    explanation: "Mixed currencies make a price impossible to trust.",
  },
  {
    id: "q5",
    pillar: "reviews_reputation",
    text: "Have you claimed and completed your Google and main directory listings?",
    explanation: "Customers check the public record before they buy.",
  },
  {
    id: "q6",
    pillar: "reviews_reputation",
    text: "Do you reply to every review within 48 hours?",
    explanation: "A reply shows that someone is listening.",
  },
  {
    id: "q7",
    pillar: "pricing_bookings",
    text: "Do you publish a price or price range for at least three kinds of customer?",
    explanation: "A range answers the first question before it is asked.",
  },
  {
    id: "q8",
    pillar: "pricing_bookings",
    text: "Do you know what share of your business comes directly, not through platforms?",
    explanation: "Direct business is the part you can build on.",
  },
  {
    id: "q9",
    pillar: "food_menu",
    text: "Is every product or service priced once, in one currency, with no duplicates across pages?",
    explanation: "Two prices for one item make a customer doubt every other number.",
  },
  {
    id: "q10",
    pillar: "food_menu",
    text: "Does every product or service state what is included and what it costs in total?",
    explanation: "A customer who cannot calculate the total will compare on price alone.",
  },
  {
    id: "q11",
    pillar: "guest_experience",
    text: "Is there a written service routine that every shift follows?",
    explanation: "Without a written routine, every person does it differently.",
  },
  {
    id: "q12",
    pillar: "guest_experience",
    text: "Is there a written complaint routine that staff use the same day?",
    explanation: "A complaint handled the same day is usually forgotten.",
  },
  {
    id: "q13",
    pillar: "team_ownership",
    text: "Does one named person own the offer, the calendar and the website wording?",
    explanation: "When nobody owns them, they drift apart.",
  },
  {
    id: "q14",
    pillar: "team_ownership",
    text: "Has your team had service training in the last twelve months?",
    explanation: "Standards fade without refreshers.",
  },
  {
    id: "q15",
    pillar: "systems_numbers",
    text: "Can you produce last month's sales, enquiries and sources within two days?",
    explanation: "You cannot improve what you cannot measure.",
  },
  {
    id: "q16",
    pillar: "systems_numbers",
    text: "Are customer and supplier contacts kept in one system, not in spreadsheets and phones?",
    explanation: "Repeat business depends on knowing who your customers are.",
  },
];

export const questionsBySector: Record<BusinessType, Question[]> = {
  hotel,
  restaurant,
  clinic,
  real_estate: realEstate,
  event_venue: eventVenue,
  other,
};

export function questionsFor(sector: BusinessType | null | undefined): Question[] {
  return (sector && questionsBySector[sector]) || questionsBySector.other;
}
