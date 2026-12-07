import { wedding } from "@/data/wedding";

export function weddingDate() {
  return new Date(wedding.dateTime);
}

export function formatLongDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: wedding.timeZone,
  });
}

export function weekdayLabel(date: Date) {
  return date.toLocaleDateString("en-US", { weekday: "long", timeZone: wedding.timeZone }).toUpperCase();
}

export function monthLabel(date: Date) {
  return date.toLocaleDateString("en-US", { month: "long", timeZone: wedding.timeZone }).toUpperCase();
}

export function dayNumber(date: Date) {
  return date.toLocaleDateString("en-US", { day: "numeric", timeZone: wedding.timeZone });
}

export function yearNumber(date: Date) {
  return date.toLocaleDateString("en-US", { year: "numeric", timeZone: wedding.timeZone });
}

export function clockLabel(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: wedding.timeZone,
  });
}

export function calendarParts(date: Date) {
  const month = date.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: wedding.timeZone });
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: wedding.timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  const year = Number(parts.find((p) => p.type === "year")?.value);
  const monthIndex = Number(parts.find((p) => p.type === "month")?.value) - 1;
  const day = Number(parts.find((p) => p.type === "day")?.value);
  const first = new Date(Date.UTC(year, monthIndex, 1));
  const firstWeekday = new Date(first.toLocaleString("en-US", { timeZone: "UTC" })).getUTCDay();
  const mondayIndex = (firstWeekday + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  return { month, mondayIndex, daysInMonth, day };
}

/** Google Calendar URL. Times stay in the wedding time zone. */
export function googleCalendarUrl() {
  const start = toCalendarStamp(wedding.dateTime);
  const end = toCalendarStamp(wedding.endTime);
  const title = `${wedding.groom.first} ${wedding.groom.last} & ${wedding.bride.first} ${wedding.bride.last}'s Wedding`;
  const details = `Join us to celebrate the wedding of ${wedding.groom.first} & ${wedding.bride.first} at ${wedding.venue.name}, ${wedding.venue.city}.`;
  const location = `${wedding.venue.name}, ${wedding.venue.city}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    ctz: wedding.timeZone,
    details,
    location,
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

function toCalendarStamp(iso: string) {
  const date = new Date(iso);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: wedding.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return `${get("year")}${get("month")}${get("day")}T${get("hour")}${get("minute")}${get("second")}`;
}

export function mapsEmbedUrl() {
  const query = encodeURIComponent(wedding.venue.mapsQuery);
  return `https://maps.google.com/maps?q=${query}&z=15&output=embed`;
}

export function mapsDirectionsUrl() {
  const query = encodeURIComponent(wedding.venue.mapsQuery);
  return `https://www.google.com/maps/dir/?api=1&destination=${query}`;
}

export function whatsappShareUrl(pageUrl: string) {
  const when = formatLongDate(weddingDate());
  const text = `You are invited to the wedding of ${wedding.groom.first} ${wedding.groom.last} & ${wedding.bride.first} ${wedding.bride.last} on ${when} at ${wedding.venue.name}, ${wedding.venue.city}. ${pageUrl}`;
  const digits = wedding.whatsappNumber.replace(/\D/g, "");
  const base = digits ? `https://wa.me/${digits}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
