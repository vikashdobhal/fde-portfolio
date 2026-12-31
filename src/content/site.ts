/**
 * Every fact on the site lives here.
 * Empty strings are hidden on the page, so fill them in when you are ready.
 */
export const site = {
  name: "Vikash Dobhal",
  role: "Forward deployed engineer",
  place: "Dehradun, India",
  intro:
    "I’m a full-stack developer who works where the problem is: beside the people who have it, until the software runs in their hands.",
  url: "", // Your live address, e.g. "https://example.com"
  github: "https://github.com/vikashdobhal",
  linkedin: "",
  email: "", // Anything here becomes public
};

export const nav = [
  { label: "Route", href: "#route" },
  { label: "Work", href: "#work" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Contact", href: "#contact" },
];

export const route = [
  { title: "Listen", text: "Sit with the people doing the job. Watch where the work gets stuck." },
  { title: "Map", text: "Draw the systems, the data and the limits. Agree on what success looks like." },
  { title: "Prototype", text: "Put something small and real in front of them, then change it together." },
  { title: "Ship", text: "Package it, deploy it where they work, and stay for the first real use." },
  { title: "Hand over", text: "Leave code, notes and habits their team can carry on without me." },
];

export const featured = {
  title: "ada-scan",
  summary:
    "An API that checks any web page for accessibility problems. Send it a URL. It opens the page in a real browser, tests it against WCAG A and AA rules, and returns every violation.",
  stack: "Node, Express, Puppeteer, axe-core, OpenAPI, Docker",
  href: "https://github.com/vikashdobhal/ada-scan",
};

export const projects = [
  {
    title: "Azure React app",
    text: "A personal reference app for React hooks, GraphQL, Node and DevOps concepts, built with Chakra UI and Apollo.",
    href: "https://github.com/vikashdobhal/Azure-react-app",
  },
  {
    title: "Coder House",
    text: "A Next.js starter with a multi-stage Dockerfile that separates building, development and production.",
    href: "https://github.com/vikashdobhal/coder-house-project",
  },
];

export const toolkit = [
  { area: "What people touch", tools: ["React", "Next.js", "Chakra UI", "Sass", "Bootstrap"], mark: "ridge" },
  { area: "What does the work", tools: ["Node.js", "Express", "GraphQL", "Apollo"], mark: "river" },
  { area: "What proves it works", tools: ["Puppeteer", "axe-core", "WCAG checks"], mark: "peak" },
  { area: "What gets it there", tools: ["Docker", "GitHub", "OpenAPI"], mark: "road" },
] as const;
