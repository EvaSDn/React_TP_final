import { describe, expect, test } from "vitest";
import { addDays, daysUntil, formatDate, formatDueIn, toIsoDate } from "./format";

describe("format", () => {
  test("formatDate écrit la date en français", () => {
    expect(formatDate("2026-11-30")).toBe("30 novembre 2026");
  });

  test("daysUntil compte les jours entiers", () => {
    const today = new Date(2026, 10, 25, 15, 30);
    expect(daysUntil("2026-11-30", today)).toBe(5);
    expect(daysUntil("2026-11-20", today)).toBe(-5);
    expect(daysUntil("2026-11-25", today)).toBe(0);
  });

  test("formatDueIn", () => {
    const today = new Date(2026, 10, 25);
    expect(formatDueIn("2026-11-30", today)).toBe("dans 5 jours");
    expect(formatDueIn("2026-11-20", today)).toBe("il y a 5 jours");
    expect(formatDueIn("2026-11-26", today)).toBe("demain");
  });

  test("addDays ne modifie pas sa date", () => {
    const start = new Date(2026, 10, 25);
    const result = addDays(start, 21);
    expect(toIsoDate(result)).toBe("2026-12-16");
    expect(toIsoDate(start)).toBe("2026-11-25");
  });

  test("toIsoDate à 0 h 30 reste le jour local", () => {
    expect(toIsoDate(new Date(2026, 0, 1, 0, 30))).toBe("2026-01-01");
  });
});
