import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArticleShell, ByLine, H2, Paragraph, RelatedPosts } from "@/components/blog/ArticleLayout";
import { useArticleMeta } from "@/components/blog/articleMeta";
import { useFaqMeta } from "@/components/blog/faqMeta";
import { birthdaysBetween, goldenBirthday } from "@/lib/golden-birthday";

// unique: gives the weekday and a countdown for a golden birthday still ahead, counts how the 366
// possible birthdays split by golden age, and settles 29 February (it can never fall in a leap year).
// own-data: calendar count, computed by birthdaysBetween() in src/lib/golden-birthday.ts, 2026-12-23
const GROUPS = [
  { from: 1, to: 5, who: "Golden before or just as school starts." },
  { from: 6, to: 12, who: "A children's party, usually planned by parents." },
  { from: 13, to: 17, who: "A teenage birthday, still at home." },
  { from: 18, to: 24, who: "Often away at college or in a first job." },
  { from: 25, to: 31, who: "An adult birthday, with time to plan it." },
];
const ALL = birthdaysBetween(1, 31);
const CHILD = birthdaysBetween(1, 17);

const FAQ = [
  {
    q: "What is a golden birthday?",
    a: "It is the birthday when your age matches the day of the month you were born on. If you were born on the 24th, your golden birthday is the day you turn 24. Everyone gets one, and it only happens once.",
  },
  {
    q: "What if my golden birthday has already passed?",
    a: "Some people celebrate the double golden birthday instead, when they turn twice the day they were born on. Someone born on the 14th was golden at 14 and doubles it at 28.",
  },
  {
    q: "When is the golden birthday for someone born on 29 February?",
    a: "The year they turn 29. That year is never a leap year, because a leap year plus 29 is always an odd number. So the day itself is marked on 28 February or 1 March.",
  },
];

const show = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const GoldenBirthday = () => {
  useArticleMeta({
    title: "Golden Birthday Calculator: Find Your Year and the Day",
    description: "Enter your date of birth to see the year of your golden birthday, which day of the week it falls on, and how long is left. Works for 29 February too.",
    canonical: "https://whatismyage.me/blog/golden-birthday-calculator/",
    headline: "Golden birthday calculator",
    publishedDate: "2026-12-23",
  });
  useFaqMeta(FAQ);

  const [dob, setDob] = useState("");
  const r = useMemo(() => goldenBirthday(dob, new Date()), [dob]);

  return (
    <ArticleShell>
      <h1 className="font-display text-3xl sm:text-4xl text-foreground leading-tight mb-3">Golden birthday calculator</h1>
      <p className="text-[17px] text-foreground/90 leading-relaxed mb-6">
        Your golden birthday is when you turn the same number as the day you were born on. Born on the 24th? It's your 24th birthday.
      </p>

      <div className="rounded-2xl border border-border bg-card p-6">
        <label htmlFor="gb-dob" className="block text-sm font-semibold mb-2">Date of birth</label>
        <input
          id="gb-dob"
          type="date"
          min="1900-01-01"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-3 py-3 text-base"
        />
        <div aria-live="polite" className="mt-5">
          {r ? (
            <>
              <p className="font-display text-2xl text-foreground">
                {r.weekday}, {show(r.date)}
              </p>
              <p className="mt-1 text-foreground/80">
                {r.status === "today" && `It's today. Happy golden birthday, you're ${r.age}!`}
                {r.status === "ahead" && `You'll turn ${r.age}. That's ${r.days.toLocaleString("en-US")} day${r.days === 1 ? "" : "s"} from now.`}
                {r.status === "past" && `You turned ${r.age}, ${r.days.toLocaleString("en-US")} day${r.days === 1 ? "" : "s"} ago. Your double golden birthday is at ${r.age * 2}, in ${r.year + r.age}.`}
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">Pick a date and the answer shows here.</p>
          )}
        </div>
      </div>

      <H2>Do it in your head</H2>
      <Paragraph>
        Add the day you were born to the year you were born. Born on 9 June 2019: 2019 + 9 = 2028. That's the golden year, and the
        date stays 9 June.
      </Paragraph>

      <H2>How old are people on their golden birthday?</H2>
      <Paragraph>
        There are {ALL} possible birthdays in a calendar, counting 29 February. {CHILD} of them, or {Math.round((CHILD / ALL) * 100)}%, turn
        golden before the age of 18. So if you've only just heard of it, yours has probably gone by.
      </Paragraph>
      <div className="my-6 overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-secondary/60 text-left">
              <th className="px-3 py-2">Born on the</th>
              <th className="px-3 py-2">Possible birthdays</th>
              <th className="px-3 py-2">What it tends to look like</th>
            </tr>
          </thead>
          <tbody>
            {GROUPS.map((g) => (
              <tr key={g.from} className="border-t border-border">
                <td className="px-3 py-2 font-semibold whitespace-nowrap">{g.from} to {g.to}</td>
                <td className="px-3 py-2">{birthdaysBetween(g.from, g.to)}</td>
                <td className="px-3 py-2">{g.who}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Paragraph>
        The latest anyone can be is 31, and only {birthdaysBetween(31, 31)} dates in the year allow it, because five months have no 31st.
      </Paragraph>

      <H2>The 29 February problem</H2>
      <Paragraph>
        A leap-day baby turns 29 on a date that doesn't exist. Leap years are even numbers. Add 29 and you always get an odd one, and
        odd years are never leap years. The calculator shows 28 February. If you would rather keep 1 March, nobody can
        tell you that's wrong.
      </Paragraph>

      <H2>Planning one that's still ahead</H2>
      <Paragraph>
        Check the weekday first. If it lands on a Tuesday, book the Saturday before or after. Then use the number: 16 friends, 21
        photos, a list of 27 small things. Gold balloons are the usual theme, but the number is the part that belongs to one person.
      </Paragraph>

      <H2>Questions people ask</H2>
      {FAQ.map((f) => (
        <div key={f.q} className="mb-5">
          <h3 className="font-semibold text-foreground mb-1">{f.q}</h3>
          <p className="text-foreground/90 leading-relaxed">{f.a}</p>
        </div>
      ))}
      <Paragraph>
        For your age today in years, months and days, go to the <Link to="/" className="underline">age calculator</Link>.
      </Paragraph>
      <ByLine publishedDate="2026-12-23" />

      <RelatedPosts
        posts={[
          { tag: "Weekday", title: "What day of the week was I born?", href: "/blog/what-day-of-the-week-was-i-born/" },
          { tag: "Milestone", title: "When will I be 10,000 days old?", href: "/blog/what-day-will-i-be-10000-days-old/" },
        ]}
      />
    </ArticleShell>
  );
};

export default GoldenBirthday;
