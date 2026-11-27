// =========================================================
// SINGLE SOURCE OF TRUTH for Lesson 04 episode data.
// Both this lesson's own script.js AND the site-wide Home.html
// search read from this ONE file. Edit episodes ONLY here.
//
// NOTE — YOUTUBE LINKS LIVE IN FIREBASE, NOT HERE:
// See lessonVideos/<lessonId>/<ep> in the Firebase Realtime
// Database (managed from admin.html).
// =========================================================
window.CURRENT_LESSON = {
  lessonId: "lesson04",
  lesson: "Lesson 04",
  unit: "UNIT 04 — LOGIC GATES",
  episodes: [
    { ep:"01", unit:"UNIT 04 — Logic Gates", title:"P1 | Logic Gates ", tags:"AND · OR · NOT · NAND · NOR", duration:"00:00", thumb:"thumbnails/lesson04-thumbnail1.png" },
    { ep:"02", unit:"UNIT 04 — Logic Gates", title:"P2 | Logic Gates ", tags:"XOR · XNOR · truth table", duration:"00:00", thumb:"thumbnails/lesson04-thumbnail2.png" }
  ]
};
