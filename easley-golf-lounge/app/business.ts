export const business = {
  name: "Easley Golf Lounge",
  shortName: "EGL",
  price: 25,
  playersPerBay: 4,
  address: {
    street: "619 Gentry Memorial Hwy, Ste G",
    city: "Easley",
    state: "SC",
    postalCode: "29640",
  },
  phone: "(864) 307-8130",
  phoneHref: "tel:+18643078130",
  email: "info@easleygolflounge.com",
  hours: "Open daily, 10:00 AM–12:00 AM",
  bookingUrl:
    "https://app.birrdi.com/u/reserve?team_booking_link_id=easley-golf-lounge",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=619+Gentry+Memorial+Hwy+Ste+G+Easley+SC+29640",
  giftCardsUrl: "https://www.easleygolflounge.com/s/gift-cards",
  loyaltyUrl: "https://www.easleygolflounge.com/loyalty-club",
  eventInquiryEmail: "info@easleygolflounge.com",
  socials: {
    facebook: "https://www.facebook.com/easleygolflounge",
    instagram: "https://www.instagram.com/easleygolflounge",
    tiktok: "https://www.tiktok.com/@easleygolflounge",
  },
  memberships: [
    {
      name: "Par Membership",
      price: 150,
      audience: "For members and one guest",
      features: [
        "24/7 facility access",
        "Unlimited golf",
        "Up to two hours every day",
        "Member plus one guest",
        "No initiation fee",
        "No long-term commitment",
        "Cancel anytime",
      ],
    },
    {
      name: "Junior Fairway",
      price: 125,
      audience: "For golfers 17 and younger",
      features: [
        "Up to two hours every day",
        "Bring up to two guests",
        "Practice or play virtual rounds",
        "Designed for golfers 17 and younger",
      ],
    },
  ],
  faqs: [
    {
      question: "How much does a simulator bay cost?",
      answer: "$25 per hour, per bay. Each bay accommodates up to four people.",
    },
    {
      question: "How many people can play in one bay?",
      answer: "Up to four players can share a simulator bay.",
    },
    {
      question: "Do I need to bring equipment?",
      answer:
        "No. Golf clubs, balls, and tees are available. You are also welcome to bring your own clubs.",
    },
    {
      question: "Is the lounge beginner-friendly?",
      answer:
        "Yes. The simulators welcome every skill level, from first-time golfers to experienced players.",
    },
    {
      question: "How do I book?",
      answer:
        "Book online through the reservation link or call the lounge at (864) 307-8130.",
    },
    {
      question: "When can members play?",
      answer:
        "Members receive 24/7 facility access, subject to their membership terms and bay availability.",
    },
    {
      question: "Can I host a party or group event?",
      answer:
        "Yes. The lounge hosts corporate outings, birthday parties, tournaments, and group gatherings. Send an event inquiry to start planning.",
    },
    {
      question: "Do you offer leagues?",
      answer:
        "Yes. Indoor leagues offer a social way to play with friends and meet other golfers. Contact the lounge for the next available league.",
    },
    {
      question: "What is the cancellation policy?",
      answer:
        "Cancellations made at least 12 hours in advance receive a full refund. Cancellations made less than 12 hours before the booked session may be subject to a fee.",
    },
  ],
} as const;

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: business.name,
  description:
    "Indoor golf simulator lounge in Easley, South Carolina offering hourly bays, memberships, leagues, and events.",
  telephone: "+1-864-307-8130",
  email: business.email,
  priceRange: "$25 per simulator bay per hour",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.postalCode,
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "24:00",
    },
  ],
  sameAs: Object.values(business.socials),
};
