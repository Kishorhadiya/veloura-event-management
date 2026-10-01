import { createContext, useState, useEffect } from "react";
import { eventsData } from "../data/eventsData";
import { normalizeEvents } from "../utils/eventUtils";

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const storedEvents = localStorage.getItem("premiumEvents");
    if (storedEvents) {
      try {
        const parsed = JSON.parse(storedEvents);
        const defaults = normalizeEvents(eventsData);
        const defaultById = Object.fromEntries(defaults.map((e) => [e.id, e]));

        const updated = normalizeEvents(parsed).map((item) => defaultById[item.id] || item);
        const updatedIds = new Set(updated.map((e) => e.id));
        const missingDefaults = defaults.filter((e) => !updatedIds.has(e.id));
        const merged = [...updated, ...missingDefaults];

        setEvents(merged);
        localStorage.setItem("premiumEvents", JSON.stringify(merged));
      } catch {
        const normalized = normalizeEvents(eventsData);
        setEvents(normalized);
        localStorage.setItem("premiumEvents", JSON.stringify(normalized));
      }
    } else {
      const normalized = normalizeEvents(eventsData);
      setEvents(normalized);
      localStorage.setItem("premiumEvents", JSON.stringify(normalized));
    }
  }, []);

  const addEvent = (newEvent) => {
    const normalized = normalizeEvents([newEvent])[0];
    if (!normalized) return;
    const updatedEvents = [normalized, ...events];
    setEvents(updatedEvents);
    localStorage.setItem("premiumEvents", JSON.stringify(updatedEvents));
  };

  return (
    <EventContext.Provider value={{ events, addEvent }}>
      {children}
    </EventContext.Provider>
  );
};
