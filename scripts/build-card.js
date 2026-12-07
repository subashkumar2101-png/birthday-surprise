import fs from "node:fs";

// Customize these details before committing!
const GIRLFRIEND_NAME = "Her Name";
const BIRTHDAY_MONTH_DAY = "12-25"; // Format: MM-DD (example: "12-25" for Dec 25)
const BIRTHDAY_MESSAGE = `Happy Birthday, ${GIRLFRIEND_NAME}! Every day with you feels brighter, warmer, and more special. Here's to another amazing year of laughs, adventures, and us.`;

const DAILY_NOTES = [
  "Still smiling thinking about the last time we laughed until our stomachs hurt.",
  "You make ordinary days feel like my favorite days.",
  "Counting down the days until I get to celebrate you properly.",
  "One of my favorite things in the world is talking to you.",
  "You bring so much warmth and kindness into my life."
];

const REASONS_I_LOVE_YOU = [
  "Your smile and the way your eyes light up",
  "How thoughtful and caring you are",
  "The way we can talk about anything or sit in comfortable silence",
  "How you make every moment feel special"
];

const now = new Date();
const year = now.getUTCFullYear();
const [targetMonth, targetDay] = BIRTHDAY_MONTH_DAY.split("-").map(Number);

const todayMidnightUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
let targetMidnightUtc = Date.UTC(year, targetMonth - 1, targetDay);

// If her birthday already passed earlier this calendar year, point to next year's date
if (todayMidnightUtc > targetMidnightUtc) {
  targetMidnightUtc = Date.UTC(year + 1, targetMonth - 1, targetDay);
}

const msPerDay = 1000 * 60 * 60 * 24;
const daysLeft = Math.round((targetMidnightUtc - todayMidnightUtc) / msPerDay);
const isBirthdayToday = daysLeft === 0;

const dayIndex = Math.floor(todayMidnightUtc / msPerDay) % DAILY_NOTES.length;
const todaysNote = DAILY_NOTES[dayIndex];

const reasonsHtml = REASONS_I_LOVE_YOU.map((item) => `<li>${escapeHtml(item)}</li>`).join("\n        ");

const headline = isBirthdayToday
  ? `Happy Birthday, ${escapeHtml(GIRLFRIEND_NAME)}!`
  : `${daysLeft} ${daysLeft === 1 ? "Day" : "Days"} Until ${escapeHtml(GIRLFRIEND_NAME)}'s Birthday`;

const subtext = isBirthdayToday
  ? escapeHtml(BIRTHDAY_MESSAGE)
  : `A little daily note waiting for you until your big day (${escapeHtml(BIRTHDAY_MONTH_DAY)}).`;

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

fs.mkdirSync("public", { recursive: true });

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>For ${escapeHtml(GIRLFRIEND_NAME)}</title>
    <style>
      :root {
        --bg: #fff5f7;
        --card: #ffffff;
        --accent: #e11d48;
        --accent-soft: #ffe4e6;
        --text: #27171c;
        --muted: #6b4c57;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 1.5rem;
        background: radial-gradient(circle at top, #ffe4e6, var(--bg) 65%);
        font-family: system-ui, -apple-system, sans-serif;
        color: var(--text);
      }
      .card {
        width: 100%;
        max-width: 620px;
        background: var(--card);
        border: 1px solid #fecdd3;
        border-radius: 24px;
        padding: 2.25rem;
        box-shadow: 0 20px 50px rgba(225, 29, 72, 0.08);
      }
      .pill {
        display: inline-block;
        background: var(--accent-soft);
        color: var(--accent);
        font-weight: 600;
        font-size: 0.85rem;
        padding: 0.35rem 0.8rem;
        border-radius: 999px;
      }
      h1 {
        margin: 1rem 0 0.6rem;
        font-size: clamp(1.75rem, 4vw, 2.4rem);
        line-height: 1.2;
      }
      p.lead {
        margin: 0 0 1.5rem;
        color: var(--muted);
        font-size: 1.05rem;
        line-height: 1.6;
      }
      .note-box {
        background: #fff1f2;
        border-left: 4px solid var(--accent);
        border-radius: 12px;
        padding: 1rem 1.25rem;
        margin-bottom: 1.5rem;
        font-style: italic;
        line-height: 1.5;
      }
      h2 {
        font-size: 1.05rem;
        margin: 0 0 0.6rem;
        color: var(--accent);
      }
      ul {
        margin: 0;
        padding-left: 1.25rem;
        line-height: 1.7;
        color: var(--text);
      }
      footer {
        margin-top: 1.75rem;
        font-size: 0.82rem;
        color: var(--muted);
      }
    </style>
  </head>
  <body>
    <main class="card">
      <span class="pill">${isBirthdayToday ? "Today Is the Day" : "Birthday Countdown"}</span>
      <h1>${headline}</h1>
      <p class="lead">${subtext}</p>
      <div class="note-box">"${escapeHtml(todaysNote)}"</div>
      <h2>Little Things I Adore About You</h2>
      <ul>
        ${reasonsHtml}
      </ul>
      <footer>Updated automatically via GitHub Actions • ${now.toUTCString()}</footer>
    </main>
  </body>
</html>
`;

fs.writeFileSync("public/index.html", html, "utf8");
console.log(`Built birthday page (daysLeft=${daysLeft}, isBirthdayToday=${isBirthdayToday})`);
