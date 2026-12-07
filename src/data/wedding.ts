/**
 * All guest-facing wedding details live in this file.
 * Replace the placeholder names, date, venue, photos, and wishes
 * without touching the layout components.
 */
export type ScheduleItem = {
  time: string;
  title: string;
  icon: "guests" | "nikah" | "entrance" | "dinner" | "dance" | "farewell";
};

export type Wish = {
  id: string;
  name: string;
  message: string;
  createdAt: string;
};

export const wedding = {
  groom: {
    first: "Adam",
    last: "Saleh",
    parentsLabel: "Mr. & Mrs.",
    father: "Fuad Saleh",
    mother: "Mona Saleh",
  },
  bride: {
    first: "Yasmin",
    last: "Amin",
    parentsLabel: "Mr. & Mrs.",
    father: "Samir Amin",
    mother: "Rania Amin",
  },
  /** ISO date used for the countdown, calendar, and “Add to Calendar”. */
  dateTime: "2027-08-14T20:00:00+05:30",
  endTime: "2027-08-15T00:00:00+05:30",
  timeZone: "Asia/Kolkata",
  welcomeTime: "19:30",
  receptionTime: "21:30",
  ceremonyName: "Nikah",
  venue: {
    name: "Grand Hyatt Mumbai",
    city: "Mumbai",
    address: "Off Western Express Highway, Santacruz East, Mumbai",
    mapsQuery: "Grand Hyatt Mumbai, Mumbai",
  },
  dressCode: {
    label: "Party Attire",
    colors: ["#3c261c", "#6d5144", "#e6d3c4"],
  },
  schedule: [
    { time: "19:30", title: "Arrival of Guests", icon: "guests" },
    { time: "20:00", title: "Nikah and signing of the marriage contract", icon: "nikah" },
    { time: "21:00", title: "Zaffa: entry of the couple", icon: "entrance" },
    { time: "21:45", title: "Dinner", icon: "dinner" },
    { time: "22:45", title: "Cake cutting and dance", icon: "dance" },
    { time: "00:00", title: "Farewell", icon: "farewell" },
  ] satisfies ScheduleItem[],
  /**
   * Couple photographs. Swap these URLs for your own images
   * (place files in /public and use paths like "/gallery/1.jpg").
   */
  gallery: [
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=75",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=75",
    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=75",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=75",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=75",
    "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1000&q=75",
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=75",
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=75",
  ],
  wishes: [
    {
      id: "w1",
      name: "Sharma Family",
      message: "You two look made for each other. Congratulations!",
      createdAt: "2026-12-05T14:30:00+05:30",
    },
    {
      id: "w2",
      name: "Verma Family",
      message: "May your home always be filled with joy and laughter.",
      createdAt: "2026-12-04T15:30:00+05:30",
    },
    {
      id: "w3",
      name: "Gupta Family",
      message: "Congrats! Cannot wait to dance at your wedding.",
      createdAt: "2026-12-03T16:30:00+05:30",
    },
    {
      id: "w4",
      name: "Agarwal Family",
      message: "Best wishes on this new chapter of your life.",
      createdAt: "2026-12-02T17:30:00+05:30",
    },
    {
      id: "w5",
      name: "Mishra Family",
      message: "May your love grow stronger with every passing year.",
      createdAt: "2026-12-01T18:30:00+05:30",
    },
    {
      id: "w6",
      name: "Mama ji and Mami ji",
      message: "Saat janmon ka saath mubarak ho!",
      createdAt: "2026-11-30T19:30:00+05:30",
    },
    {
      id: "w7",
      name: "Bua ji and Fufa ji",
      message: "Stay happy, stay together, always.",
      createdAt: "2026-11-29T20:30:00+05:30",
    },
    {
      id: "w8",
      name: "Chacha ji and Chachi ji",
      message: "Wishing you a wonderful journey as you build your new life together.",
      createdAt: "2026-11-28T21:30:00+05:30",
    },
  ] satisfies Wish[],
  suggestedWishes: [
    "May your marriage be filled with warmth, laughter, and a lifetime of gentle days.",
    "Wishing you a home full of light, and a love that only grows kinder.",
    "Congratulations. What a joy it will be to celebrate with you.",
    "May every year together be softer and sweeter than the one before.",
  ],
  giftMessage: "Your presence would be the greatest gift we could receive!",
  /**
   * Optional song. Put a file at public/music.mp3 or paste a direct audio URL.
   * Leave empty to use the built-in soft melody.
   */
  musicSrc: "",
  /** Include country code, digits only, e.g. "9198xxxxxxx". Leave empty to open WhatsApp’s share sheet. */
  whatsappNumber: "",
};

export function coupleNames() {
  return `${wedding.groom.first} & ${wedding.bride.first}`;
}

export function fullCoupleNames() {
  return `${wedding.groom.first} ${wedding.groom.last} & ${wedding.bride.first} ${wedding.bride.last}`;
}
