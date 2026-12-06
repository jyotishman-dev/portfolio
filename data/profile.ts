const gh = (repo: string) => `https://opengraph.githubassets.com/1/jyotishman-dev/${repo}`;
const X = "https://x.com/jyotishman__dev";

export const profile = {
  name: "Jyotishman Pathak",
  avatar: "/profile.png",
  role: "Full Stack Developer | AI Enthusiast",
  status: "Exploring AI agents · Building in public",
  openToWork: true,
  headline: "I'm a backend engineer who ships real-time systems end-to-end, now building autonomous AI agents from first principles.",
 about: [
  "Final-year Electronics and Instrumentation Engineering student (graduating in 2027), focused on web development, backend real-time systems, and AI agents.",
  "Currently interning at NIELIT, building an interactive ATMP (Assembly, Testing, Marking, Packaging) simulation with modern semiconductor machines and a clean room, in Unity and Blender, with AR/VR training modules for workers.",
  "My college major project was a comparative machine learning system for breast cancer prediction, focused on explainability using XAI and Grad-CAM.",
  "Previously served as the Web Lead at JIST Coding Club, driving technical initiatives and peer learning.",
  "Passionate about founding engineering, contract builds, and shipping products that solve real-world problems.",
],
  github: { 
    label: "This is my GitHub", 
    sub: "@jyotishman-dev", 
    blurb: "Real-time systems, AI agents, and contract builds. READMEs with architecture for each.", 
    href: "https://github.com/jyotishman-dev" 
  },
  resume: { 
    label: "This is my Resume", 
    sub: "PDF · Updated recently", 
    blurb: "One page: founding engineer, backend & real-time systems, AI agents, and contract builds.", 
    href: "/jyotishman-resume.pdf" 
  },
  work: [
   {
  company: "NIELIT",
  title: "XR & Simulation Developer Intern",
  period: "Aug 2026 – Present",
  blurb: "Building an ATMP semiconductor plant simulation in Unity and Blender: modern machines, a clean room, and AR/VR training so workers can learn clean room protocols in an immersive environment."
},
    {
      company: "BlueStock Fintech",
      title: "Backend Engineering Intern",
      period: "July 2025 – Nov 2025",
      blurb: "Built scalable backend APIs to support core system functionality and improve data processing pipelines."
    },
    {
      company: "Freelance / Contract",
      title: "Founding Engineer & Contractor",
      period: "2025 – Present",
      blurb: "Taking end-to-end ownership of contract builds, from architecture design to deploying production-ready real-time systems."
    }
  ],
  cohort: {
    title: "100xDevs · Web Dev + DevOps Bootcamp",
    href: "https://100xdevs.com/",
    sub: "Harkirat Singh's cohort · Remote",
    blurb: "An intensive, project-based bootcamp covering the MERN stack from fundamentals to production. Built and shipped multiple full-stack applications through weekly assignments and hands-on challenges.",
    period: "June 2026 – Present",
    shipped: [] as { label: string; href: string }[],
  },
  projects: [
    { name: "Centralized Exchange", stack: "TypeScript · Bun · Redis", img: "/projects/cex.png", href: "https://github.com/jyotishman-dev/cex" },
    { name: "Browser Agent", stack: "TypeScript · Playwright · OpenAI API", img: gh("browser-agent"), href: "https://github.com/jyotishman-dev/browser-agent" },
    { name: "QuickDuel", stack: "WebSockets · Redis · BullMQ", img: "/projects/quickduel.png", href: "https://github.com/jyotishman-dev/quickduel" },
    { name: "AI Agent CLI", stack: "TypeScript · Bun · OpenAI API", img: gh("ai-agent-cli"), href: "https://github.com/jyotishman-dev/ai-agent-cli" },
    { name: "Screensy", stack: "TypeScript · Next.js · Canvas API", img: "/projects/screensy.png", href: "https://github.com/jyotishman-dev/screensy" },
    { name: "tui-typer", stack: "TypeScript · React · Ink", img: gh("tui-typer"), href: "https://github.com/jyotishman-dev/tui-typer" },
    { name: "SketchSprint", stack: "TypeScript · WebSockets · Canvas API", img: "/projects/sketchsprint.png", href: "https://github.com/jyotishman-dev/sketchsprint" },
    { name: "CanvasDraft", stack: "TypeScript · Next.js · Canvas API", img: "/projects/canvasdraft.png", href: "https://github.com/jyotishman-dev/canvasdraft" },
    { name: "Sphere Events", stack: "Next.js · Tailwind CSS · Motion", img: "/projects/sphere-landing.png", href: "https://github.com/jyotishman-dev/sphere-landing" },
  ],
  featured: {
    name: "Screensy",
    blurb: "Friendly screen recorder: screen share + face cam + custom wallpaper backgrounds, composited and recorded entirely in the browser.",
    badge: "150+ demos shipped with it, and people are using it",
    img: "/projects/screensy.png",
    site: "https://screensy.jyotishman.work/", // Updated to match your domain style
    repo: "https://github.com/jyotishman-dev/screensy",
  },
  blogs: {
    href: "https://medium.com/@jyotishmanpathak.work",
    blurb: "I write about distributed systems, deploying to real servers, and building in public.",
    posts: [
      {
        title: "I Built a Solana Prediction Market From Scratch — Here’s How the Money Really Works",
        img: "https://miro.medium.com/v2/resize:fill:320:214/1*ViyHd3J75Z4m2j4zD-_xGg.avif",
        href: "https://medium.com/@jyotishmanpathak.work/i-built-a-solana-prediction-market-from-scratch-heres-how-the-money-really-works-354e967d13b4"
      },
      {
        title: "Giving AI a “License to Act”: How I Built an Autonomous SRE War-Room with TrueForge & Qodo",
        img: "https://miro.medium.com/v2/resize:fill:320:214/1*THV7p094ki2cNLhx6nAqcQ.png",
        href: "https://medium.com/@jyotishmanpathak.work/giving-ai-a-license-to-act-how-i-built-an-autonomous-sre-war-room-with-trueforge-qodo-e62e329a6452"
      },
    ],
  },
  tweets: [
    { 
      text: "Built a voice-AI agent using @livekit. Handled speech to text, text to speech, voice activity and turn detection, tool calling, and fallbacks on models.", 
      date: "12:54 PM · Sep 9, 2026", 
      likes: 66, 
      href: `${X}/status/2026288780760756676` 
    },
    { 
      text: "Built this platform in 2.5 days using @claudeai as my coding partner. It records and saves my shared screen in beautiful templates in a fraction of a second.", 
      date: "4:03 PM · Aug 21, 2026", 
      likes: 54, 
      href: `${X}/status/2026288780760756676` 
    },
  
  ],
  contact: { 
    email: "mailto:jyotishmanpathak.work@gmail.com",
    linkedin: "https://www.linkedin.com/in/jyotishmanpathak",
    x: X 
  },
};