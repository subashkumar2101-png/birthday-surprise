import fs from "node:fs";

const CONFIG = {
  girlfriendName: "Her Name",
  birthdayMonthDay: "12-14", // December 14
  birthdayMessage:
    "Happy Birthday, my love! Every single day with you is my favorite chapter. Here's to celebrating you today and always.",

  // Revealed when she clicks "Click here for the gift"
  giftLabel: "Click here for the gift 🎁",
  photoUrl: "./us.jpg",
  photoCaption: "One of my favorite moments with you",

  // Your song link
  songTitle: "Our Song — Listen on YouTube",
  songUrl:
    "https://www.youtube.com/watch?v=b68HETiNO98&list=RDb68HETiNO98&start_radio=1",

  // 7-day countdown leading into December 14!
  dateMessages: {
    "12-07": "7 days to go! Still smiling thinking about our favorite memories together.",
    "12-08": "6 days left: Reminder that you make ordinary days feel like my favorite days.",
    "12-09": "5 days left: One of my favorite things is laughing with you over our inside jokes.",
    "12-10": "4 days left: Counting down until I get to see that big birthday smile.",
    "12-11": "3 days left: Thank you for bringing so much warmth and care into my life.",
    "12-12": "2 days left: Almost birthday week finale—get ready!",
    "12-13": "Tomorrow is the big day! Sleep well tonight, birthday girl.",
    "12-14": "IT'S FINALLY DECEMBER 14! Happy Birthday! Open your gift/card when you're ready."
  },

  // Fallback notes for any other date
  fallbackNotes: [
    "Counting down the days until December 14!",
    "You bring so much warmth and happiness into my life every single day.",
    "Every moment with you is a moment I cherish."
  ],

  reasonsILoveYou: [
    "Your smile and the way your eyes light up",
    "How thoughtful, kind, and genuine you are",
    "Our inside jokes that nobody else understands",
    "How every moment with you feels like home"
  ]
};

// Use IST (+05:30) so the date switches right at midnight in India
const nowUtc = new Date();
const istOffsetMs = 5.5 * 60 * 60 * 1000;
const nowIst = new Date(nowUtc.getTime() + istOffsetMs);

const year = nowIst.getUTCFullYear();
const currentMonth = String(nowIst.getUTCMonth() + 1).padStart(2, "0");
const currentDay = String(nowIst.getUTCDate()).padStart(2, "0");
const todayMonthDay = `${currentMonth}-${currentDay}`;

const [targetMonth, targetDay] = CONFIG.birthdayMonthDay.split("-").map(Number);
const todayMidnight = Date.UTC(year, nowIst.getUTCMonth(), nowIst.getUTCDate());
let targetMidnight = Date.UTC(year, targetMonth - 1, targetDay);

if (todayMidnight > targetMidnight) {
  targetMidnight = Date.UTC(year + 1, targetMonth - 1, targetDay);
}

const msPerDay = 1000 * 60 * 60 * 24;
const daysLeft = Math.round((targetMidnight - todayMidnight) / msPerDay);
const isBirthdayToday = daysLeft === 0;

const fallbackIndex = Math.floor(todayMidnight / msPerDay) % CONFIG.fallbackNotes.length;
const todaysNote =
  CONFIG.dateMessages[todayMonthDay] || CONFIG.fallbackNotes[fallbackIndex];

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const giftSection = CONFIG.photoUrl
  ? `<div class="gift-section">
      <button type="button" class="gift-btn" id="reveal-gift-btn" aria-expanded="false" aria-controls="gift-reveal">
        ${escapeHtml(CONFIG.giftLabel)}
      </button>
      <figure class="photo-wrap" id="gift-reveal" hidden>
        <img src="${escapeHtml(CONFIG.photoUrl)}" alt="${escapeHtml(CONFIG.photoCaption)}" />
        <figcaption>${escapeHtml(CONFIG.photoCaption)}</figcaption>
      </figure>
    </div>`
  : "";

const songSection = CONFIG.songUrl
  ? `<div class="song-box">
      <span>🎵</span>
      <div>
        <div class="song-label">Soundtrack for today</div>
        <a href="${escapeHtml(CONFIG.songUrl)}" target="_blank" rel="noopener noreferrer">
          ${escapeHtml(CONFIG.songTitle || "Listen to our song")} →
        </a>
      </div>
    </div>`
  : "";

const reasonsHtml = CONFIG.reasonsILoveYou
  .map((item) => `<li>${escapeHtml(item)}</li>`)
  .join("\n        ");

const headline = isBirthdayToday
  ? `Happy Birthday, ${escapeHtml(CONFIG.girlfriendName)}!`
  : `${daysLeft} ${daysLeft === 1 ? "Day" : "Days"} Until ${escapeHtml(CONFIG.girlfriendName)}'s Birthday`;

const subtext = isBirthdayToday
  ? escapeHtml(CONFIG.birthdayMessage)
  : `Countdown to December 14 • Today's date: ${todayMonthDay}`;

fs.mkdirSync("public", { recursive: true });

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>For ${escapeHtml(CONFIG.girlfriendName)}</title>
    <style>
      :root {
        --bg: #fff5f7;
        --card: #ffffff;
        --accent: #e11d48;
        --accent-hover: #be123c;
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
        line-height: 1.55;
      }
      .gift-section {
        margin-bottom: 1.5rem;
      }
      .gift-btn {
        width: 100%;
        cursor: pointer;
        border: none;
        border-radius: 14px;
        padding: 0.9rem 1.25rem;
        background: var(--accent);
        color: #ffffff;
        font-size: 1rem;
        font-weight: 600;
        transition: background 0.2s ease, transform 0.15s ease;
      }
      .gift-btn:hover {
        background: var(--accent-hover);
      }
      .gift-btn:active {
        transform: scale(0.99);
      }
      .photo-wrap {
        margin: 1rem 0 0;
        text-align: center;
      }
      .photo-wrap img {
        width: 100%;
        max-height: 340px;
        object-fit: cover;
        border-radius: 16px;
        border: 1px solid #fecdd3;
      }
      .photo-wrap figcaption {
        margin-top: 0.55rem;
        font-size: 0.88rem;
        color: var(--muted);
      }
      .song-box {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        background: #fff8f9;
        border: 1px solid #fecdd3;
        border-radius: 14px;
        padding: 0.85rem 1.1rem;
        margin-bottom: 1.5rem;
      }
      .song-box span { font-size: 1.5rem; }
      .song-label { font-size: 0.78rem; color: var(--muted); }
      .song-box a {
        color: var(--accent);
        font-weight: 600;
        text-decoration: none;
      }
      .song-box a:hover { text-decoration: underline; }
      h2 {
        font-size: 1.05rem;
        margin: 0 0 0.6rem;
        color: var(--accent);
      }
      ul {
        margin: 0;
        padding-left: 1.25rem;
        line-height: 1.7;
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
      <span class="pill">${isBirthdayToday ? "Today Is the Day ✨" : "Birthday Countdown"}</span>
      <h1>${headline}</h1>
      <p class="lead">${subtext}</p>
      <div class="note-box">"${escapeHtml(todaysNote)}"</div>
      ${songSection}
      ${giftSection}
      <h2>Little Things I Adore About You</h2>
      <ul>
        ${reasonsHtml}
      </ul>
      <footer>Updated automatically for December 14</footer>
    </main>
    <script>
      const btn = document.getElementById("reveal-gift-btn");
      const panel = document.getElementById("gift-reveal");
      if (btn && panel) {
        btn.addEventListener("click", () => {
          const isHidden = panel.hasAttribute("hidden");
          if (isHidden) {
            panel.removeAttribute("hidden");
            btn.setAttribute("aria-expanded", "true");
            btn.textContent = "Hide gift photo";
          } else {
            panel.setAttribute("hidden", "");
            btn.setAttribute("aria-expanded", "false");
            btn.textContent = ${JSON.stringify(CONFIG.giftLabel)};
          }
        });
      }
    </script>
  </body>
</html>
`;

fs.writeFileSync("public/index.html", html, "utf8");
console.log(`Built page for ${todayMonthDay} (daysLeft=${daysLeft})`);
