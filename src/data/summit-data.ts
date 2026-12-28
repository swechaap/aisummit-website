export interface CoreTheme {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  landmark: string;
}

export const CORE_THEMES: CoreTheme[] = [
  {
    id: "fully-opensource-llms",
    number: "01",
    title: "Fully Open-Source LLMs",
    shortDesc:
      "True openness goes beyond publishing locked model weights. This theme focuses on models released with reproducible training code, documented and consented datasets, transparent architecture choices, and open evaluation benchmarks so any community, university, or builder can inspect how a system behaves, verify its limits, and improve it without proprietary gatekeeping.",
    landmark: "Lighthouse",
  },
  {
    id: "open-source-datasets",
    number: "02",
    title: "Open Source Data Sets",
    shortDesc:
      "Language, culture, and everyday knowledge are collective resources created by communities over generations. This theme explores open, equitable dataset curation anchored in clear provenance, informed consent, contributor attribution, and reciprocal licensing so regional voices remain accessible for public research and local model training rather than locked inside private silos.",
    landmark: "Shoreline",
  },
  {
    id: "ai-sovereignty",
    number: "03",
    title: "AI Sovereignty",
    shortDesc:
      "Technological independence means regions and communities retain meaningful control over the data, models, languages, and computing infrastructure they rely upon. This theme examines localized hosting, public digital infrastructure, and collaborative open-source ecosystems that prevent dependency on distant cloud monopolies.",
    landmark: "Dolphin's Nose",
  },
  {
    id: "llms-cpus-edge",
    number: "04",
    title: "LLMs for CPUs and Edge Devices",
    shortDesc:
      "Large hyperscale systems demand massive electricity, cooling water, and expensive hardware. This theme champions compact, quantized, task-specific language models engineered to run reliably and offline on standard CPUs, everyday laptops, school desktops, and low-power edge devices.",
    landmark: "Hillside Relay",
  },
  {
    id: "ai-for-people",
    number: "05",
    title: "AI for People",
    shortDesc:
      "Technology should be measured by how directly it strengthens everyday human dignity and public well-being. This theme centers people-first applications across mother-tongue education, civic participation, accessible healthcare, rural livelihoods, and transparent public services.",
    landmark: "Town & Coast",
  },
  {
    id: "llms-tinkering",
    number: "06",
    title: "LLMs for Tinkering",
    shortDesc:
      "People should be able to shape and adapt the tools they use rather than remain passive consumers of fixed apps. This theme encourages hands-on experimentation, prompt exploration, fine-tuning small models on local hardware, and creative customization led by students, developers, and curious learners.",
    landmark: "Workshops",
  },
  {
    id: "agents-automation",
    number: "07",
    title: "Agents and Automation",
    shortDesc:
      "Automation can either erode livelihoods or free people from repetitive drudgery. This theme examines transparent AI agents and structured workflow automation designed to assist workers, shorten tedious routine effort, preserve human judgment, and support dignified employment.",
    landmark: "Harbor",
  },
  {
    id: "ai-safety-guardrails",
    number: "08",
    title: "AI Safety & Guardrails",
    shortDesc:
      "Meaningful safety is grounded in real-world impact rather than distant sci-fi scenarios. This theme covers practical risk mitigation, independent bias auditing, privacy protection, and human-in-the-loop safeguards ensuring no opaque automated system unfairly denies access to essential services or rights.",
    landmark: "Breakwater",
  },
  {
    id: "opensource-hardware-robotics",
    number: "09",
    title: "Open Source Hardware and Robotics",
    shortDesc:
      "Software freedom reaches its full potential when paired with open, repairable physical design. This theme brings open-source schematics, local fabrication, modular sensors, and assistive robotics together so communities can build, understand, maintain, and adapt hardware locally.",
    landmark: "Boatyard",
  },
  {
    id: "policy-governance-regulation",
    number: "10",
    title: "Policy, Governance & Regulation",
    shortDesc:
      "Rules governing powerful technologies should be shaped openly in the public interest rather than by voluntary self-regulation alone. This theme addresses enforceable privacy protections, algorithmic transparency, public procurement standards, labor safeguards, and democratic oversight institutions.",
    landmark: "Public Hall",
  },
];

export const CORE_TRACKS = [
  {
    id: "education",
    number: "01",
    title: "AI in Education",
    summary:
      "Exploring how open-source AI strengthens mother-tongue learning, classroom resources, academic research, and teacher agency while protecting student privacy and ensuring equitable access across rural and urban schools.",
  },
  {
    id: "infrastructure",
    number: "02",
    title: "AI Infrastructure",
    summary:
      "Addressing the backend architecture, shared public compute, energy-conscious deployment, and open hardware foundations required to train, host, and sustain open-source AI independently.",
  },
  {
    id: "industry",
    number: "03",
    title: "AI in Industry",
    summary:
      "Examining practical, transparent adoption across local enterprises, workshops, startups, and industrial workflows that enhances productivity while supporting workers' skills, livelihoods, and dignity.",
  },
  {
    id: "governance",
    number: "04",
    title: "AI in Governance",
    summary:
      "Deploying auditable, consent-first AI for public-sector efficiency, open policy implementation, fair welfare delivery, and administrative transparency accountable to citizens.",
  },
];

export const PROGRAMME_FORMATS = [
  {
    id: "idea-pitch",
    title: "Peoples AI Idea Pitch",
    duration: "5 Minutes",
    vignette:
      "A schoolteacher or college student standing with a simple sketchbook pitching a Telugu voice homework helper for village classrooms.",
    note: "Recognizing grassroots ideas aimed at building people-centric AI.",
  },
  {
    id: "startup-showcase",
    title: "Startup Showcase",
    duration: "10 Minutes",
    vignette:
      "A small local team demonstrating a low-cost crop advisory tool built alongside smallholder farmers using open data.",
    note: 'Highlighting ventures committed to the "Startup for People" spirit.',
  },
  {
    id: "lightning-talks",
    title: "Lightning Talks",
    duration: "15 Minutes",
    vignette:
      "A coastal fisherfolk youth, nurse, or developer sharing one sharp lesson from the field—like reading sea forecasts or fixing a bias bug.",
    note: "Concise, high-impact presentations on targeted topics.",
  },
  {
    id: "talks",
    title: "Talks",
    duration: "30 Minutes",
    vignette:
      "A researcher, organizer, or engineer walking through how an open model, public dataset, or privacy safeguard works in practice.",
    note: "Standard presentations detailing specific technical or policy developments.",
  },
  {
    id: "panels",
    title: "Panels",
    duration: "45 Minutes",
    vignette:
      "Four chairs in a semi-circle—a teacher, a worker representative, a developer, and a policy thinker—debating real-world impact together.",
    note: "Moderated discussions among industry, academic, and policy experts.",
  },
  {
    id: "workshop",
    title: "Workshop",
    duration: "60 Minutes",
    vignette:
      "Neighbors leaning over shared laptops—translating Telugu science worksheets with open speech tools or auditing a dataset line by line.",
    note: "Hands-on, interactive instructional sessions.",
  },
  {
    id: "long-workshop",
    title: "Long Workshop",
    duration: "90 Minutes",
    vignette:
      "An extended community lab table—assembling an offline-capable small language model on CPU hardware or documenting local dialects.",
    note: "In-depth technical training and deep-dive sessions.",
  },
  {
    id: "hackathon",
    title: "Hackathon",
    duration: "Extended Activity",
    vignette:
      "Students, designers, and tinkerers sketching solutions side by side for the RTIH Hackathon—building tools that work offline and stay open.",
    note: "Collaborative development challenge focused on open AI solutions.",
  },
  {
    id: "community-stalls",
    title: "Community Stalls",
    duration: "Ongoing",
    vignette:
      "A lively veranda of wooden demo tables—children trying Telugu voice games, farmers testing leaf-scan prototypes, and open-source groups.",
    note: "Dedicated physical space for community projects and organizations.",
  },
];

export const ANNOUNCEMENTS = [
  {
    slug: "cfp-open-vizag-2027",
    date: "Dec 20, 2026",
    category: "CFP",
    pinned: true,
    title: "Call for Proposals Now Open for Vizag (Feb 19–20)",
    excerpt:
      "Submit talks, workshops, lightning talks, and Peoples AI Idea Pitches aligned with fully open-source code, datasets, and weights.",
    body: "We invite researchers, students, farmers' collectives, worker representatives, educators, and open-source builders to submit proposals for the Visakhapatnam edition. All technical model sessions must include open training code, documented datasets, and modifiable weights.",
  },
  {
    slug: "rtih-hackathon-announcement",
    date: "Dec 15, 2026",
    category: "Hackathon",
    pinned: false,
    title: "RTIH Hackathon: Build Offline-First Telugu & Civic AI Tools",
    excerpt:
      "Form teams ahead of the main summit to prototype people-centered tools for education, coastal safety, agriculture, and civic access.",
    body: "The RTIH Hackathon brings together students, designers, and domain practitioners in Vizag to build practical open-source prototypes that run on modest hardware and respect community data.",
  },
  {
    slug: "regional-outreach-vizag",
    date: "Dec 10, 2026",
    category: "Outreach",
    pinned: false,
    title: "Regional Outreach Talks Across Visakhapatnam Campuses",
    excerpt:
      "Join our pre-summit community and technical meetups in and around Vizag leading up to February 19–20.",
    body: "Ahead of the main summit, volunteers and speakers are hosting hands-on open-source AI introductions at colleges and community spaces across Visakhapatnam.",
  },
];

export const SCHEDULE_SESSIONS = [
  {
    id: "s1",
    day: "Day 1 · Feb 19",
    time: "09:30 – 10:15",
    room: "Main Hall",
    title: "Opening Keynote: Towards People-Centered, Fully Open-Source AI",
    speakers: "Organizing Collective & Guests",
    track: "AI in Governance",
    format: "Talks",
    theme: "AI for People",
  },
  {
    id: "s2",
    day: "Day 1 · Feb 19",
    time: "10:30 – 11:30",
    room: "Lab A",
    title: "Running Telugu Small Language Models Offline on School CPUs",
    speakers: "Community EdTech Builders",
    track: "AI in Education",
    format: "Workshop",
    theme: "LLMs for CPUs & Edge Devices",
  },
  {
    id: "s3",
    day: "Day 1 · Feb 19",
    time: "11:45 – 12:30",
    room: "Main Hall",
    title: "Panel: Protecting Livelihoods & Dignity in the Age of Automation",
    speakers: "Educators, Worker Reps & Researchers",
    track: "AI in Industry",
    format: "Panels",
    theme: "Agents & Automation",
  },
  {
    id: "s4",
    day: "Day 2 · Feb 20",
    time: "10:00 – 11:30",
    room: "Lab B",
    title: "Building Consented, Attributed Community Voice Datasets",
    speakers: "Regional Language Volunteers",
    track: "AI Infrastructure",
    format: "Long Workshop",
    theme: "Open Source Data Sets",
  },
  {
    id: "s5",
    day: "Day 2 · Feb 20",
    time: "14:00 – 15:00",
    room: "Main Hall",
    title: "Peoples AI Idea Pitch & Startup Showcase",
    speakers: "Shortlisted Grassroots Teams",
    track: "AI in Industry",
    format: "Peoples AI Idea Pitch",
    theme: "AI for People",
  },
];

export const SPEAKERS = [
  {
    id: "sp1",
    name: "Dr. Kavitha Rao",
    role: "Speaker",
    affiliation: "Public Health & Telugu Voice Tech",
    track: "AI in Governance",
    talkTitle: "Offline Voice Checklists for Rural Maternal Care",
    language: "English / Telugu",
    bio: "Works with community health workers across Andhra Pradesh to design consent-first, offline-capable voice tools.",
    repoUrl: "https://github.com",
  },
  {
    id: "sp2",
    name: "Srinivasulu M.",
    role: "Panelist",
    affiliation: "Coastal Fisherfolk Collective, Vizag",
    track: "AI in Infrastructure",
    talkTitle: "Reading Satellite Sea Forecasts Beyond Cell-Tower Range",
    language: "Telugu / English",
    bio: "Collaborates with coastal communities around Visakhapatnam on accessible weather and fishing-zone advisories.",
    repoUrl: "https://github.com",
  },
  {
    id: "sp3",
    name: "Ananya Deshmukh",
    role: "Workshop Lead",
    affiliation: "Open Education & FOSS Schools",
    track: "AI in Education",
    talkTitle: "Running Telugu Small Language Models Offline on School CPUs",
    language: "English",
    bio: "Builds lightweight open-source classroom tools that run on modest hardware without student data tracking.",
    repoUrl: "https://github.com",
  },
  {
    id: "sp4",
    name: "Deepak Kumar",
    role: "Mentor",
    affiliation: "Vizag Maker & Hardware Commons",
    track: "AI Infrastructure",
    talkTitle: "Repairable Open-Blueprint Sensors for Small Farms",
    language: "English / Telugu",
    bio: "Mentors college students and local technicians on open hardware, edge inference, and right-to-repair.",
    repoUrl: "https://github.com",
  },
];

export const PARTNER_GROUPS = [
  {
    category: "Government & Public Sector",
    items: [{ name: "IT Ministry", status: "Provisional" }],
  },
  {
    category: "Research & Policy Organizations",
    items: [
      { name: "Aapti Institute", status: "Listed" },
      { name: "Digital Empowerment Foundation (DEF)", status: "Listed" },
      { name: "Centre for Financial Accountability (CFA)", status: "Listed" },
      { name: "Viswam", status: "Listed" },
      { name: "Open Knowledge Foundation (OKI)", status: "Listed" },
    ],
  },
  {
    category: "Technical & Developer Communities",
    items: [
      { name: "GitLab", status: "Listed" },
      { name: "Red Hat", status: "Listed" },
      { name: "Debian", status: "Listed" },
      { name: "Rust", status: "Listed" },
      { name: "Google Developer Groups (GDG)", status: "Listed" },
      { name: "Wikimedia (Wiki)", status: "Listed" },
      { name: "OpenStreetMap (OSM)", status: "Listed" },
    ],
  },
  {
    category: "Data & Infrastructure Technologies",
    items: [
      { name: "Tensor", status: "Listed" },
      { name: "Kafka", status: "Listed" },
    ],
  },
  {
    category: "Academic & Professional Bodies",
    items: [
      { name: "Academic Institutions", status: "Target" },
      { name: "College Clubs", status: "Target" },
      { name: "ACM", status: "Target" },
      { name: "IEEE", status: "Target" },
    ],
  },
];
