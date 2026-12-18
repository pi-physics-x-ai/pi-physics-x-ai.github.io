// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the page.
// ─────────────────────────────────────────────────────────────

const SERIES = {
  title: "AI × Physics Seminar",
  institution: "Perimeter Institute for Theoretical Physics",
  blurb:
    "A seminar series at Perimeter Institute on the interface of artificial " +
    "intelligence and physics: machine learning for physics, physics for " +
    "machine learning, and everything in between.",
  // Default details shown in the "Logistics" section. Leave "" to hide a line.
  when: "Thursdays, 11:00 am ET",
  where: "Room TBA, Perimeter Institute",
  mailingList: "",   // URL to subscribe, or ""
  contactEmail: "",  // or ""
};

// The "Schedule" calendar: one row per weekly slot, marked taken (a talk in
// EVENTS has that date) or open.
const SCHEDULE = {
  weekday: 4,                 // 0 = Sunday … 4 = Thursday
  firstDate: "2026-12-03",    // first slot of the series
  lastDate: "2027-05-31",     // list slots up to this date
  // Dates with no seminar (holidays etc.): "YYYY-MM-DD": "reason"
  noSeminar: {
    "2026-12-24": "Holiday break",
    "2026-12-31": "Holiday break",
  },
};

// The four organizers. `email`, `url` and `affiliation` are optional.
const ORGANIZERS = [
  { name: "Kendrick Smith", email: "kmsmith@perimeterinstitute.ca", affiliation: "Perimeter Institute", url: "" },
  { name: "Benoît Assi", email: "bassi@perimeterinstitute.ca", affiliation: "Perimeter Institute", url: "" },
  { name: "Lizzie Pratt", email: "lpratt@perimeterinstitute.ca", affiliation: "Perimeter Institute", url: "https://lizziepratt.com" },
  { name: "Yurii Kvasiuk", email: "ykvasiuk@perimeterinstitute.ca", affiliation: "Perimeter Institute", url: "https://ykvasiuk.github.io" },
];

// Talks, in any order. The page sorts them and splits upcoming / past
// automatically based on today's date.
//
//   date:     "YYYY-MM-DD"  (required)
//   time:     free text, e.g. "11:00 am ET"   (optional, falls back to nothing)
//   speaker, affiliation, title               (title can be "TBA")
//   speakerUrl: optional link on the speaker's name
//   room:     optional, overrides the default location
//   abstract: optional, shown in a click-to-expand block
//   link:     optional, e.g. Zoom link
//   recording / slides: optional, shown for past talks
//
const EVENTS = [
  {
    date: "2026-12-03",
    time: "11:00 am ET",
    speaker: "Erik Schnetter",
    speakerUrl: "http://www.perimeterinstitute.ca/personal/eschnetter/",
    affiliation: "Perimeter Institute",
    title: "Physics with AI Agents – First Steps",
    abstract:
      "By now, everybody has typed a few questions into a chatbot to see what " +
      "it can do. I will take this a few steps further: I'll show how you can " +
      "set up things on a laptop to have an agent help when writing a paper, " +
      "talk to Mathematica, write some code, or help with git and Github. I " +
      "will also explain concepts such as model, token, context, memory, " +
      "skills, etc., which are mostly rather simple ideas hiding behind " +
      "impressive words.",
  },
  {
    date: "2026-12-10",
    time: "11:00 am ET",
    speaker: "Zohar Ringel",
    affiliation: "Hebrew University of Jerusalem",
    title: "Introduction to Transformers",
  },
  {
    date: "2027-01-07",
    time: "11:00 am ET",
    speaker: "Niayesh Afshordi",
    affiliation: "Perimeter Institute for Theoretical Physics",
    title: "What is the role of a physicist in the age of AI?",
    abstract:
      "The answer depends on where the coupled human-AI system settles, so I " +
      "will treat it as a question about steady states: which ones exist, " +
      "which are stable, and which we would call good. I'll organize the talk " +
      "around three problems: what to measure, how the coupled system moves, " +
      "and how to get somewhere better. For measurement I'll take one paper " +
      "each on flourishing (causal entropic forces), agency (assistance via " +
      "empowerment), resilience (early-warning signals of tipping points) and " +
      "morality as practised (the Moral Machine experiment). For dynamics " +
      "I'll cover model collapse and knowledge collapse, with a minimal toy " +
      "model that shows a tipping point. For transition I'll discuss " +
      "AI-mediated deliberation. I'll close with what this suggests for the " +
      "physicist's role, and with open problems from a project I'm working " +
      "on, on whether humans and machines can flourish together in a " +
      "sustainable way.",
  },
  {
    date: "2027-01-14",
    time: "11:00 am ET",
    speaker: "Andrey Shkerin",
    affiliation: "Perimeter Institute for Theoretical Physics",
    title: "TBA",
  },
  {
    date: "2027-01-28",
    time: "11:00 am ET",
    speaker: "Yoni Kahn",
    affiliation: "University of Toronto",
    title: "TBA",
  },
  {
    date: "2027-03-18",
    time: "11:00 am ET",
    speaker: "David Shih",
    affiliation: "Rutgers University",
    title: "TBA",
  },
  {
    date: "2027-03-25",
    time: "11:00 am ET",
    speaker: "Lance Dixon",
    affiliation: "SLAC National Accelerator Laboratory",
    title: "TBA",
  },
  {
    date: "2027-04-08",
    time: "11:00 am ET",
    speaker: "Risa Wechsler",
    affiliation: "Stanford University",
    title: "TBA",
  },
  { date: "2027-04-09", time: "1:00 pm ET", speaker: "Jesse Thaler", affiliation: "Massachusetts Institute of Technology", title: "TBA" },
];
