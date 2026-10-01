export const FALLBACK_EVENT_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop";

export function normalizeEvent(event, index = 0) {
  if (!event || typeof event !== "object") return null;
  const id =
    event.id ||
    (typeof event.d === "string" ? event.d : null) ||
    `event-${index}-${(event.title || "untitled").toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const { d, ...rest } = event;
  return {
    ...rest,
    id,
    image: event.image || FALLBACK_EVENT_IMAGE,
  };
}

export function normalizeEvents(events) {
  if (!Array.isArray(events)) return [];
  return events.map((e, i) => normalizeEvent(e, i)).filter(Boolean);
}
