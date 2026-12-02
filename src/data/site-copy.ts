// Copy that every layout shows: the hero's welcome lines and rotating tidbits, and the
// capabilities. Kept here so the layouts (src/components/themes/) cannot drift apart.
import { resume, rfc1925Truths } from "./resume";

// The hero opens with one of these welcome prompts, picked at random on each visit and
// typed in (src/scripts/chat/chat.ts); {name} renders highlighted. The first is the
// server-rendered default for no-JS visitors and crawlers.
export const welcomes = [
  "Ask about {name}, founder of ArkaType Intelligence.",
  "What would you like to know about {name}?",
  "What is {name} building at ArkaType?",
  `{name} has ${resume.yearsOfExperience}+ years in networks, cloud and security. Ask me anything about it.`,
  "Ask me about {name}'s experience, projects or skills.",
  "How does {name} use coding agents in engineering?",
];
export const [welcomeBefore, welcomeAfter] = welcomes[0].split("{name}");
// Once the welcome has streamed in, the headline rotates every 5s while idle: a programming joke
// (fetched in the browser) alternating with one of these tidbits, all taken from the résumé.
export const tidbits = [
  "{name} started his career in 2008 at wi-tribe in Islamabad.",
  "{name} has worked across the UAE, Saudi Arabia, the USA, Sweden and Pakistan.",
  "At Sandvine, {name} led the Centre of Excellence for Traffic Classification.",
  "{name} built network intelligence for telecom operators.",
  "{name} is building FlowSense.AI, which names 800+ apps and services in network traffic without decrypting it.",
  "{name} maintains qstack: 33 open-source agent skills for Claude Code and Codex.",
  "{name} led adoption of AI-assisted development as an independent contractor at a stealth startup.",
  "{name} co-founded Vincere Systems in 2016.",
  "{name} holds three AWS certifications, Solutions Architect Professional included.",
];
// The third kind of line in the rotation: the truths of RFC 1925 (the ones that stand alone).
export const truths = rfc1925Truths.filter((t) => !t.text.startsWith("See ")).map((t) => `RFC 1925, truth ${t.number}: ${t.text}`);

// Capabilities shown on the site in place of tool lists (the printed résumé keeps the
// full tool keywords for ATS). Each claim is backed only by facts in the record.
export const capabilities = [
  {
    title: "Agentic Engineering Leadership",
    claim: "Writes specifications, uses coding agents to implement them, and reviews the work.",
    proof: [
      "Stealth Startup (Contract): led AI-assisted development and wrote guidelines for coding agents",
      "ArkaType: FlowSense.AI built agentic-first",
      "qstack: 33 open-source agent skills for planning, execution and review",
    ],
  },
  {
    title: "Network & Packet Intelligence",
    claim: "Builds traffic-classification systems for telecom networks and on-device use.",
    proof: [
      "Sandvine: DPI, PCRF and NFV for telecom operators",
      "Sandvine: led the Centre of Excellence for Traffic Classification, including signature development",
      "FlowSense.AI: on-device classification of encrypted traffic, out now on macOS",
    ],
  },
  {
    title: "Full-Stack Product Engineering",
    claim: "Builds products with React and React Native front ends, Node.js, Java and Go back ends, and AWS.",
    proof: [
      "Simplus Innovation: full-stack engineer on React, TypeScript, Redux, MongoDB and AWS",
      "Qasmia Welfare Trust: Next.js and AWS Amplify finance system with live dashboards",
      "Seamless Payments: Java Spring back ends for transaction processing",
    ],
  },
  {
    title: "Building Engineering Teams",
    claim: "Sets up and leads engineering teams, including a dedicated Agentic Software Engineering team.",
    proof: [
      "Stealth Startup (Contract): set up and led an Agentic Software Engineering team as part of building the engineering org from scratch",
      "Sandvine: led the Traffic Classification Centre of Excellence",
      "Founded Vincere Systems and ArkaType Intelligence",
    ],
  },
  {
    title: "Technical Product Leadership",
    claim: "Leads product and engineering for FlowSense.AI, a cyber-intelligence product now available on macOS.",
    proof: [
      "ArkaType: launched FlowSense.AI on macOS",
    ],
  },
  {
    title: "Network & Platform Architecture",
    claim: "Designs programmable network infrastructure and the automation that deploys it.",
    proof: [
      "PLUMgrid: SDN, VXLAN/VTEP overlays and microsegmentation for OpenStack",
      "Sandvine: CI/CD pipelines using Jenkins and Docker",
      "AWS Solutions Architect Professional, Terraform Associate",
    ],
  },
];
