// Everything on the site comes from this file, except the insight articles,
// which are Markdown files in src/content/insights. Change it here and the
// pages update on the next build.

export const site = {
  name: "Ostrander Advisory",
  person: "Nell Ostrander",
  role: "Operations consultant for mid-size manufacturers",
  description:
    "Ostrander Advisory helps manufacturers with 50 to 500 people shorten lead times, steady their schedules and grow without adding a shift. Independent, hands-on, based in Ashby-de-la-Zouch, Leicestershire.",
  // Your scheduling page: Cal.com, Calendly, SavvyCal or a mailto link.
  bookingUrl: "https://cal.com/",
  bookingLabel: "Book a call",
  email: "nell@ostranderadvisory.example",
  phone: "0115 496 0308",
  location: "Ashby-de-la-Zouch, Leicestershire. Working on site across the Midlands and the North",
  social: [{ label: "LinkedIn", url: "https://www.linkedin.com/" }],
};

export const home = {
  kicker: "Nell Ostrander, operations consultant",
  heroTitle: "Shorter lead times for manufacturers who can't stop the line to fix it",
  heroText:
    "I work on your floor with the people who run it, find the two or three things that actually hold orders up, and change them while orders keep going out.",
  // The memo card next to the headline. The figures are sample data.
  memo: {
    title: "Diagnostic summary",
    client: "Valve assembly, 140 people",
    weeks: ["Wk 1", "Wk 4", "Wk 8", "Wk 12", "Wk 16", "Wk 20"],
    leadTime: [31, 29, 24, 18, 15, 13],
    unit: "days",
    note: "Kitting moved upstream of the test cell in week 6",
    findings: [
      { label: "Quoted lead time", before: "31 days", after: "13 days" },
      { label: "On-time deliveries", before: "64%", after: "93%" },
      { label: "Overtime hours a week", before: "410", after: "120" },
    ],
    sampleNote: "Sample figures for this template",
  },
  servicesTitle: "Ways to work together",
  approachTitle: "How an engagement runs",
  workTitle: "Recent work",
  insightsTitle: "Notes from the floor",
  ctaTitle: "Thirty minutes, no slides",
  ctaText:
    "Tell me what's late, what's piling up and what you've already tried. If I can help, I'll say how; if I can't, I'll suggest who can.",
};

export type Service = {
  slug: string;
  name: string;
  length: string;
  price: string;
  summary: string;
  includes: string[];
  goodFor: string;
};

export const services: Service[] = [
  {
    slug: "diagnostic",
    name: "Operations diagnostic",
    length: "2 weeks on site",
    price: "Fixed fee from £14,500 plus VAT",
    summary:
      "A close look at how an order actually moves through your plant, from quote to dock, with a short written report and a ranked list of what to change first.",
    includes: [
      "Value stream map drawn with your team, on paper, on the floor",
      "Lead time and queue measurements at every step",
      "Interviews with team leaders, planners and two or three operators",
      "A ten-page report and a half-day working session with leadership",
    ],
    goodFor: "Owners who know something is wrong but can't yet say what",
  },
  {
    slug: "lead-time",
    name: "Lead time programme",
    length: "10 to 14 weeks",
    price: "Fixed fee, quoted after the diagnostic",
    summary:
      "We pick the constraint that matters most and change it together: layout, scheduling rules, kitting, changeovers, whatever the data says. Weekly reviews, measured results.",
    includes: [
      "Two days a week on site, the rest remote",
      "One change at a time, each measured before the next",
      "Training your team leaders to keep the gains",
      "A closing review against the numbers we agreed at the start",
    ],
    goodFor: "Plants with a clear bottleneck and a team ready to change how they work",
  },
  {
    slug: "interim",
    name: "Interim operations lead",
    length: "3 to 6 months",
    price: "Monthly fee",
    summary:
      "When a plant manager or operations director leaves suddenly, I step in to keep the floor steady and help you hire the right person.",
    includes: [
      "Daily production meetings and weekly reporting to ownership",
      "Help writing the role and interviewing candidates",
      "A 30-day handover to whoever you hire",
    ],
    goodFor: "A gap in leadership that can't wait for a search",
  },
  {
    slug: "advisory",
    name: "Owner advisory",
    length: "Ongoing",
    price: "Monthly retainer",
    summary:
      "A monthly half day with the owner or leadership team to review the numbers, think through capital decisions and keep improvement work moving.",
    includes: [
      "Monthly on-site or video session",
      "Review of your operating metrics before each session",
      "Reachable by phone between sessions",
    ],
    goodFor: "Owners who want a second opinion from someone who has run a plant",
  },
];

export const approach = [
  {
    title: "Walk the floor",
    text: "I start where the work happens, following real orders and talking to the people who touch them. No surveys, no workshops in a hotel.",
  },
  {
    title: "Measure what's slow",
    text: "Queue times, changeovers and rework, measured by hand for a week if that's what it takes. The numbers usually surprise everyone.",
  },
  {
    title: "Change one thing",
    text: "We pick the change with the biggest effect on lead time and make it properly, with your team, before moving on.",
  },
  {
    title: "Hand it over",
    text: "Your team leaders run the new routine without me. I check back at 30 and 90 days to see that it held.",
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  sector: string;
  duration: string;
  year: number;
  summary: string;
  situation: string[];
  work: { title: string; text: string }[];
  results: { figure: string; label: string }[];
  quote?: { text: string; by: string };
};

// These case studies are SAMPLES written for this template. Replace them with your own work.
export const caseStudies: CaseStudy[] = [
  {
    slug: "valve-assembly-lead-time",
    title: "Cutting a valve maker's lead time from 31 days to 13",
    client: "Family-owned valve manufacturer",
    sector: "Industrial valves",
    duration: "16 weeks",
    year: 2026,
    summary:
      "Orders waited days for parts to be gathered before the test cell. Moving kitting upstream and setting a simple pull signal freed the whole line.",
    situation: [
      "A 140-person valve maker was quoting 31 days and missing a third of its delivery dates. Sales had stopped promising dates at all, and the plant was running 400 hours of overtime a week to keep up.",
      "The owners assumed the test cell was the constraint and were pricing a second one at £950,000.",
    ],
    work: [
      {
        title: "Two weeks of measuring",
        text: "We tagged 60 orders and timed every wait. The test cell ran at 70% of capacity; orders spent most of their time waiting for complete kits of parts before they could reach it.",
      },
      {
        title: "Kitting moved upstream",
        text: "Parts were picked for each order the day before assembly, not the hour before test. Two material handlers moved from the stockroom to a kitting bench next to the line.",
      },
      {
        title: "A pull signal, not a schedule",
        text: "Assembly started an order only when the test cell had an empty rack. A whiteboard and coloured magnets replaced a daily spreadsheet that nobody trusted.",
      },
    ],
    results: [
      { figure: "13 days", label: "Quoted lead time, from 31" },
      { figure: "93%", label: "On-time deliveries, from 64%" },
      { figure: "£950k", label: "Second test cell no longer needed" },
    ],
    quote: {
      text: "We were about to buy a machine we didn't need. Nell spent two weeks with a stopwatch and saved us the purchase.",
      by: "Owner, valve manufacturer (sample quote)",
    },
  },
  {
    slug: "cabinet-shop-changeovers",
    title: "Doubling short-run capacity at a commercial joinery firm",
    client: "Commercial joinery and fit-out",
    sector: "Wood products",
    duration: "12 weeks",
    year: 2025,
    summary:
      "Changeovers on the edge bander took 45 minutes. Standard carts, presets and a sequence by material brought them under 10.",
    situation: [
      "A joinery firm fitting out hospitals and schools was turning down small orders because every job meant several long changeovers on its edge bander.",
    ],
    work: [
      {
        title: "Filming the changeover",
        text: "We filmed three changeovers and listed every step. Two thirds of the time was spent looking for tools, glue and the right roll of edge tape.",
      },
      {
        title: "Everything on one cart",
        text: "A cart for each material family, with tools, settings sheets and tape, staged before the previous job finished.",
      },
      {
        title: "Jobs sequenced by material",
        text: "The schedule grouped jobs by board and tape colour each morning, so many changeovers disappeared altogether.",
      },
    ],
    results: [
      { figure: "9 min", label: "Average changeover, from 45" },
      { figure: "2.1x", label: "Short-run orders accepted per month" },
      { figure: "0", label: "New equipment purchased" },
    ],
  },
  {
    slug: "plastics-interim",
    title: "Steadying a plastics plant through a leadership change",
    client: "Injection moulding, two plants",
    sector: "Plastics",
    duration: "5 months",
    year: 2025,
    summary:
      "After the plant manager left, I ran operations for five months, kept delivery above 95% and helped hire a permanent successor.",
    situation: [
      "An injection moulder lost its plant manager two weeks before its largest customer's annual audit, with no internal successor ready.",
    ],
    work: [
      {
        title: "A daily rhythm",
        text: "A fifteen-minute production meeting at 7:15 every morning, with the same four numbers on the board each day.",
      },
      {
        title: "Audit preparation",
        text: "Worked with quality to close eleven open corrective actions before the audit date.",
      },
      {
        title: "Hiring and handover",
        text: "Wrote the role with the owners, sat in on interviews and spent the new manager's first month alongside them.",
      },
    ],
    results: [
      { figure: "96%", label: "On-time delivery during the interim" },
      { figure: "0", label: "Major findings at the customer audit" },
      { figure: "30 days", label: "Handover to the new plant manager" },
    ],
  },
];

export const about = {
  title: "Twenty years on manufacturing floors",
  paragraphs: [
    "I started as a night-shift team leader at a pressings plant in Telford, became a plant manager at 31 and spent twelve years running operations for two mid-size manufacturers before going independent in 2019.",
    "I work with a small number of clients at a time, usually three, so that I can be on your floor when it matters. I don't bring a team of analysts or a framework with a trademark. I bring a stopwatch, a lot of questions and the habit of writing things down.",
    "Clients tend to be family-owned or private equity backed companies between 50 and 500 people, making things that are built to order or in short runs.",
  ],
  facts: [
    { label: "Years in manufacturing", value: "20" },
    { label: "Plants worked in", value: "34" },
    { label: "Clients at a time", value: "3" },
  ],
  credentials: [
    "BEng Manufacturing Engineering, Loughborough University",
    "Lean Six Sigma Black Belt",
    "Chartered Engineer, Institution of Mechanical Engineers",
  ],
};

export const contact = {
  title: "Start with a call",
  text: "Book thirty minutes directly, or send a note and I'll reply within two working days.",
};
