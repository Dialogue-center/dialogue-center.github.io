import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "@/i18n/ui";

export type EventEntry = CollectionEntry<"events"> | CollectionEntry<"eventsEn">;

/** Parses a "DD.MM.YYYY" date string into a local Date at midnight. */
export const parseDate = (dateStr: string): Date => {
  const [day, month, year] = dateStr.split(".").map(Number);
  // Month is 0-indexed in JavaScript's Date object
  return new Date(year, month - 1, day);
};

const eventTime = (event: EventEntry) => parseDate(event.data.publish_date).getTime();

/** All event articles in the given language. */
export const getEvents = (lang: Lang): Promise<EventEntry[]> =>
  lang === "en" ? getCollection("eventsEn") : getCollection("events");

/** Returns events happening today or later, soonest first. */
export const getFutureEvents = (events: EventEntry[]): EventEntry[] => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return events
    .filter((event) => eventTime(event) >= today.getTime())
    .sort((a, b) => eventTime(a) - eventTime(b));
};

/** Returns all events, newest first. */
export const sortEventsNewestFirst = (events: EventEntry[]): EventEntry[] =>
  [...events].sort((a, b) => eventTime(b) - eventTime(a));
