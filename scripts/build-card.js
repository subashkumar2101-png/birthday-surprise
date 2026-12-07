import fs from "node:fs";

const CONFIG = {
  girlfriendName: "Aiswarya",
  birthdayMonthDay: "12-14", // December 14
  birthdayMessage:
    "Happy Birthday, Aiswarya! Every single day with you is my favorite chapter. Here's to celebrating you today and always.",

  // Revealed when she clicks "Click here for the gift"
  giftLabel: "Click here for the gift 🎁",
  photoUrl: "./us.jpeg",
  photoCaption: "One of my favorite moments with you",

  // Your song link
  songTitle: "Our Song — Listen on YouTube",
  songUrl:
    "https://www.youtube.com/watch?v=b68HETiNO98&list=RDb68HETiNO98&start_radio=1",

  // Countdown messages leading into December 14
  dateMessages: {
    "12-07": "7 days to go! Still smiling thinking about our favorite memories together.",
    "12-08": "6 days left: Reminder that you make ordinary days feel like my favorite days.",
    "12-09": "5 days left: One of my favorite things is laughing with you over our inside jokes.",
    "12-10": "4 days left: Counting down until I get to see that big birthday smile.",
    "12-11": "3 days left: Thank you for bringing so much warmth and care into my life.",
    "12-12": "2 days left: Almost birthday week finale—get ready!",
    "12-13": "Tomorrow is the big day! Sleep well tonight, birthday girl.",
    "12-14": "IT'S FINALLY DECEMBER 14! Happy Birthday, Aiswarya! Open your gift/card when you're ready."
  },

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

const hearts = [
  { left: "7%", size: "1.1rem", delay: "0s", duration: "11s", symbol: "♥" },
  { left: "19%", size: "1.45rem", delay: "3s", duration: "14s", symbol: "♡" },
  { left: "34%", size: "0.95rem", delay: "6s", duration: "10s", symbol: "✦" },
  { left: "52%", size: "1.3rem", delay: "2s", duration: "13s", symbol: "♥" },
  { left: "69%", size: "1.05rem", delay: "5s", duration: "12s", symbol: "♡" },
  { left: "83%", size: "1.55rem", delay: "1s", duration: "15s", symbol: "♥" },
  { left: "92%", size: "1rem", delay: "7s", duration: "11s", symbol: "✦" }
];

const heartsHtml = hearts
  .map(
    (h) =>
      `<span class="heart" style="left:${h.left};font-size:${h.size};animation-delay:${h.delay};animation-duration:${h.duration};">${h.symbol}</span>`
  )
  .join("\n        ");

const cacheBustedPhotoUrl = CONFIG.photoUrl
  ? `${CONFIG.photoUrl}${CONFIG.photoUrl.includes("?") ? "&" : "?"}v=${nowUtc.getTime()}`
  : "";

const giftSection = cacheBustedPhotoUrl
  ? `<div class="gift-section">
      <button type="button" class="gift-btn" id="reveal-gift-btn" aria-expanded="false" aria-controls="gift-reveal">
        ${escapeHtml(CONFIG.giftLabel)}
      </button>
      <figure class="photo-wrap" id="gift-reveal" hidden>
        <img
          id="gift-photo-img"
          src="${escapeHtml(cacheBustedPhotoUrl)}"
          alt="${escapeHtml(CONFIG.photoCaption)}"
        />
        <figcaption id="gift-photo-caption">${escapeHtml(CONFIG.photoCaption)}</figcaption>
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
        --card: rgba(255, 255, 255, 0.88);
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
        padding: 1.5rem 1.5rem 7.5rem;
        position: relative;
        overflow-x: hidden;
        background: linear-gradient(-45deg, #ffe4e6, #ffd6e7, #fce7f3, #fff1f2);
        background-size: 320% 320%;
        animation: romanticGradient 16s ease infinite;
        font-family: "Georgia", system-ui, -apple-system, sans-serif;
        color: var(--text);
      }
      @keyframes romanticGradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      .bg-hearts {
        position: fixed;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 0;
      }
      .heart {
        position: fixed;
        bottom: -2rem;
        color: rgba(225, 29, 72, 0.24);
        animation-name: floatUp;
        animation-timing-function: linear;
        animation-iteration-count: infinite;
        user-select: none;
      }
      @keyframes floatUp {
        0% {
          transform: translateY(0) translateX(0) rotate(0deg) scale(0.95);
          opacity: 0;
        }
        15% { opacity: 0.9; }
        50% { transform: translateY(-52vh) translateX(14px) rotate(12deg) scale(1.05); }
        85% { opacity: 0.75; }
        100% {
          transform: translateY(-108vh) translateX(-12px) rotate(-10deg) scale(1);
          opacity: 0;
        }
      }

      /* Boy & Girl running toward each other and hugging in the background */
      .couple-scene {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 10px;
        height: 105px;
        pointer-events: none;
        z-index: 0;
        opacity: 0.55;
      }
      .runner {
        position: absolute;
        bottom: 8px;
        width: 44px;
        height: 74px;
      }
      .runner svg {
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .boy {
        left: 50%;
        animation: boyRunHug 8s ease-in-out infinite;
      }
      .girl {
        left: 50%;
        animation: girlRunHug 8s ease-in-out infinite;
      }
      .leg-a, .leg-b, .arm-a, .arm-b {
        transform-box: fill-box;
        transform-origin: top center;
      }
      .leg-a { animation: strideA 0.45s ease-in-out infinite alternate; }
      .leg-b { animation: strideB 0.45s ease-in-out infinite alternate; }
      .arm-a { animation: swingA 0.45s ease-in-out infinite alternate; }
      .arm-b { animation: swingB 0.45s ease-in-out infinite alternate; }

      .hug-burst {
        position: absolute;
        left: 50%;
        bottom: 74px;
        transform: translateX(-50%) scale(0.4);
        font-size: 1.5rem;
        color: #e11d48;
        opacity: 0;
        animation: hugHeartPop 8s ease-in-out infinite;
      }

      @keyframes boyRunHug {
        0%   { transform: translateX(-34vw) scaleX(1); }
        38%  { transform: translateX(-20px) scaleX(1); }
        46%, 74% { transform: translateX(-22px) scaleX(1); }
        84%  { transform: translateX(-24vw) scaleX(-1); }
        94%  { transform: translateX(-34vw) scaleX(-1); }
        100% { transform: translateX(-34vw) scaleX(1); }
      }
      @keyframes girlRunHug {
        0%   { transform: translateX(34vw) scaleX(-1); }
        38%  { transform: translateX(4px) scaleX(-1); }
        46%, 74% { transform: translateX(2px) scaleX(-1); }
        84%  { transform: translateX(24vw) scaleX(1); }
        94%  { transform: translateX(34vw) scaleX(1); }
        100% { transform: translateX(34vw) scaleX(-1); }
      }
      @keyframes strideA {
        0%   { transform: rotate(-28deg); }
        100% { transform: rotate(28deg); }
      }
      @keyframes strideB {
        0%   { transform: rotate(28deg); }
        100% { transform: rotate(-28deg); }
      }
      @keyframes swingA {
        0%   { transform: rotate(26deg); }
        100% { transform: rotate(-24deg); }
      }
      @keyframes swingB {
        0%   { transform: rotate(-26deg); }
        100% { transform: rotate(24deg); }
      }
      @keyframes hugHeartPop {
        0%, 42% { opacity: 0; transform: translate(-50%, 6px) scale(0.4); }
        52%      { opacity: 0.95; transform: translate(-50%, -14px) scale(1.2); }
        72%      { opacity: 0.85; transform: translate(-50%, -26px) scale(1.05); }
        80%, 100% { opacity: 0; transform: translate(-50%, -34px) scale(0.6); }
      }

      .card {
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 620px;
        background: var(--card);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(251, 113, 133, 0.35);
        border-radius: 26px;
        padding: 2.25rem;
        box-shadow: 0 24px 60px rgba(225, 29, 72, 0.14);
      }
      .pill {
        display: inline-block;
        background: var(--accent-soft);
        color: var(--accent);
        font-family: system-ui, -apple-system, sans-serif;
        font-weight: 600;
        font-size: 0.85rem;
        padding: 0.35rem 0.85rem;
        border-radius: 999px;
      }
      h1 {
        margin: 1rem 0 0.6rem;
        font-size: clamp(1.8rem, 4.2vw, 2.5rem);
        line-height: 1.2;
        letter-spacing: -0.01em;
      }
      p.lead {
        margin: 0 0 1.5rem;
        color: var(--muted);
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 1.05rem;
        line-height: 1.6;
      }
      .note-box {
        background: rgba(255, 241, 242, 0.9);
        border-left: 4px solid var(--accent);
        border-radius: 14px;
        padding: 1rem 1.25rem;
        margin-bottom: 1.5rem;
        font-style: italic;
        line-height: 1.6;
      }
      .gift-section {
        margin-bottom: 1.5rem;
      }
      .gift-btn {
        width: 100%;
        cursor: pointer;
        border: none;
        border-radius: 14px;
        padding: 0.95rem 1.25rem;
        background: linear-gradient(135deg, #e11d48, #f43f5e);
        color: #ffffff;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 1rem;
        font-weight: 600;
        box-shadow: 0 10px 24px rgba(225, 29, 72, 0.22);
        transition: transform 0.18s ease, box-shadow 0.2s ease, filter 0.2s ease;
      }
      .gift-btn:hover {
        filter: brightness(1.04);
        transform: translateY(-1px);
        box-shadow: 0 14px 28px rgba(225, 29, 72, 0.28);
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
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.88rem;
        color: var(--muted);
      }
      .song-box {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        background: rgba(255, 248, 249, 0.92);
        border: 1px solid #fecdd3;
        border-radius: 14px;
        padding: 0.85rem 1.1rem;
        margin-bottom: 1.5rem;
        font-family: system-ui, -apple-system, sans-serif;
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
        font-size: 1.1rem;
        margin: 0 0 0.6rem;
        color: var(--accent);
      }
      ul {
        margin: 0;
        padding-left: 1.25rem;
        line-height: 1.75;
        font-family: system-ui, -apple-system, sans-serif;
      }
      footer {
        margin-top: 1.75rem;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.82rem;
        color: var(--muted);
      }
      @media (prefers-reduced-motion: reduce) {
        body, .heart, .boy, .girl, .leg-a, .leg-b, .arm-a, .arm-b, .hug-burst {
          animation: none;
        }
      }
    </style>
  </head>
  <body>
    <div class="bg-hearts" aria-hidden="true">
      ${heartsHtml}
    </div>

    <div class="couple-scene" aria-hidden="true">
      <div class="hug-burst">♥</div>
      <div class="runner boy">
        <svg viewBox="0 0 44 74">
          <circle cx="22" cy="12" r="7" fill="#be123c" />
          <path class="arm-b" d="M22 22 L12 36" stroke="#be123c" stroke-width="4" stroke-linecap="round" />
          <rect x="17" y="21" width="10" height="20" rx="4" fill="#e11d48" />
          <path class="arm-a" d="M23 23 L35 34" stroke="#be123c" stroke-width="4" stroke-linecap="round" />
          <path class="leg-b" d="M20 41 L14 66" stroke="#881337" stroke-width="4.5" stroke-linecap="round" />
          <path class="leg-a" d="M24 41 L30 66" stroke="#be123c" stroke-width="4.5" stroke-linecap="round" />
        </svg>
      </div>
      <div class="runner girl">
        <svg viewBox="0 0 44 74">
          <circle cx="22" cy="12" r="7" fill="#db2777" />
          <path d="M15 11 Q14 22 13 26" stroke="#be185d" stroke-width="3.5" fill="none" stroke-linecap="round" />
          <path class="arm-b" d="M22 22 L12 36" stroke="#db2777" stroke-width="3.8" stroke-linecap="round" />
          <path d="M16 21 L28 21 L32 43 L12 43 Z" fill="#f43f5e" />
          <path class="arm-a" d="M23 23 L35 34" stroke="#db2777" stroke-width="3.8" stroke-linecap="round" />
          <path class="leg-b" d="M20 43 L15 66" stroke="#be185d" stroke-width="4" stroke-linecap="round" />
          <path class="leg-a" d="M24 43 L29 66" stroke="#f43f5e" stroke-width="4" stroke-linecap="round" />
        </svg>
      </div>
    </div>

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
      const img = document.getElementById("gift-photo-img");
      const caption = document.getElementById("gift-photo-caption");

      if (img && caption) {
        const defaultCaption = caption.textContent;
        img.addEventListener("error", () => {
          img.style.display = "none";
          caption.textContent =
            "Could not load public/us.jpeg yet — verify that us.jpeg is inside public/ and the latest GitHub Actions deployment finished.";
        });
        img.addEventListener("load", () => {
          img.style.display = "";
          caption.textContent = defaultCaption;
        });
      }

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
