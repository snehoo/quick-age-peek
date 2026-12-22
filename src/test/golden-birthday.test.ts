import { describe, expect, it } from "vitest";
import { birthdaysBetween, goldenBirthday } from "../lib/golden-birthday";

const today = new Date(2026, 11, 23);
describe("golden birthday", () => {
  it("adds the day of the month to the birth year", () => {
    const r = goldenBirthday("2004-08-24", today)!;
    expect([r.age, r.year, r.status, r.weekday]).toEqual([24, 2028, "ahead", "Thursday"]);
  });
  it("knows past and today", () => {
    expect(goldenBirthday("1990-05-10", today)!.status).toBe("past");
    expect(goldenBirthday("2003-12-23", today)!.status).toBe("today");
  });
  it("puts a 29 February golden birthday on 28 February", () => {
    const r = goldenBirthday("2000-02-29", today)!;
    expect(r.date.toISOString().slice(0, 10)).toBe("2029-02-28");
    for (let y = 1904; y < 2100; y += 4) expect((y + 29) % 4).not.toBe(0);
  });
  it("rejects dates that do not exist", () => {
    expect(goldenBirthday("2001-02-30", today)).toBeNull();
    expect(goldenBirthday("", today)).toBeNull();
  });
  it("counts calendar birthdays", () => {
    expect(birthdaysBetween(1, 31)).toBe(366);
    expect(birthdaysBetween(31, 31)).toBe(7);
    expect(birthdaysBetween(1, 12)).toBe(144);
    expect(birthdaysBetween(1, 17)).toBe(204);
    expect(birthdaysBetween(18, 31)).toBe(162);
  });
});
