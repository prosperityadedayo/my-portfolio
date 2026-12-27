export type Picture = { src: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  group: "Products" | "Websites" | "Business systems";
  type: string;
  summary: string;
  role: string;
  status: string;
  /** Background colour behind the screenshots */
  tint: string;
  image: Picture;
  phone?: Picture;
  link?: { href: string; label: string };
  code?: string;
  lead: string;
  problem?: { title: string; text: string };
  answer?: { title: string; text: string };
  quote?: string;
  screens?: { title: string; image: Picture; text: string }[];
  screensNote?: string;
  featuresTitle?: string;
  features?: { title: string; text: string }[];
  did: string[];
  stack: string;
  /** True when others built it too. Search engines are then told you contributed. */
  team?: boolean;
  /** What Google shows. Keep titles under 60 characters and descriptions under 160. */
  seo: { title: string; description: string };
};

/** The order here is the order on the Work page. The first four show on the home page. */
export const projects: Project[] = [
  {
    slug: "remitovate",
    seo: {
      title: "Remitovate, Invoicing App",
      description: "How Prosperity Adedayo designed and built Remitovate, a live invoicing app for freelancers and small businesses, with Next.js, Supabase and AI."
    },
    name: "Remitovate",
    group: "Products",
    type: "Invoicing product",
    summary: "Invoices, customers and payment status for small businesses.",
    role: "Product, design and engineering",
    status: "Live",
    tint: "#dfe1fb",
    image: {
      src: "/images/rv-doc.webp",
      width: 1600,
      height: 1000
    },
    phone: {
      src: "/images/rv-m-list.webp",
      width: 600,
      height: 1298
    },
    link: {
      href: "https://remitovate.vercel.app",
      label: "Visit Remitovate"
    },
    code: "https://github.com/prosperityadedayo/remitovate",
    lead: "An invoicing product for freelancers and small businesses, taken from an empty folder to a working app.",
    problem: {
      title: "Invoicing is small work that never ends",
      text: "People who invoice from a template retype the same details, lose track of numbering, and find out late that someone has not paid."
    },
    answer: {
      title: "Enter it once, reuse it everywhere",
      text: "Business details, customers and past services are saved the first time. A new invoice starts mostly finished, takes the next number and ends as a PDF."
    },
    screens: [
      {
        title: "See where things stand",
        image: {
          src: "/images/rv-dash.webp",
          width: 1600,
          height: 1000
        },
        text: "What is paid, what is owed and what is late."
      },
      {
        title: "Describe the work",
        image: {
          src: "/images/rv-ai.webp",
          width: 1600,
          height: 1000
        },
        text: "Type a sentence and turn it into line items to check."
      },
      {
        title: "Send something professional",
        image: {
          src: "/images/rv-doc.webp",
          width: 1600,
          height: 1000
        },
        text: "Download, print, share or send a reminder."
      },
      {
        title: "Follow it through",
        image: {
          src: "/images/rv-list.webp",
          width: 1600,
          height: 1000
        },
        text: "Every invoice carries a status, so late payment is visible."
      }
    ],
    screensNote: "Real interface with sample data. The business, customers and amounts are invented.",
    featuresTitle: "How it is put together",
    features: [
      {
        title: "The browser never decides",
        text: "Pages show data and collect input. They do not choose which business it belongs to."
      },
      {
        title: "Server actions check first",
        text: "Every action works out the business from the signed-in account."
      },
      {
        title: "The database checks again",
        text: "Row-level security repeats the ownership rule inside PostgreSQL."
      },
      {
        title: "One record, two views",
        text: "The PDF and the screen are built from the same invoice."
      },
      {
        title: "AI with a fallback",
        text: "Two AI services read a typed sentence. If neither answers, a rule-based parser takes over."
      },
      {
        title: "Only what is needed",
        text: "The sentence is sent to AI. Customer records are not."
      }
    ],
    did: [
      "Product decisions and scope",
      "Interface design",
      "Database structure and access rules",
      "Application code, front to back",
      "Deployment"
    ],
    stack: "Next.js, TypeScript, Tailwind CSS, Supabase, PostgreSQL, React PDF"
  },
  {
    slug: "oyaoh",
    team: true,
    seo: {
      title: "OYAOH, Event Discovery Platform",
      description: "OYAOH helps people in African cities find events, compare tickets and save plans. See what Prosperity Adedayo built with the team."
    },
    name: "OYAOH",
    group: "Products",
    type: "Events product",
    summary: "Event discovery and ticketing for African cities.",
    role: "Full-stack engineer, front end and back end",
    status: "Launching soon",
    tint: "#fbe9c4",
    image: {
      src: "/images/oy-home.webp",
      width: 1374,
      height: 728
    },
    phone: {
      src: "/images/oy-m-explore.webp",
      width: 482,
      height: 1055
    },
    link: {
      href: "https://oyaoh.com",
      label: "Visit OYAOH"
    },
    lead: "A city-based way to find events, compare tickets and keep plans in one place, for web and mobile.",
    problem: {
      title: "Finding the event is only half the job",
      text: "Someone planning a weekend has several questions at once. What is on near me? Can I afford it? Can I trust the organiser? What if it is cancelled?"
    },
    answer: {
      title: "Answer the questions in the order people ask them",
      text: "OYAOH starts from a city, narrows by category, then puts address, ticket tiers, refund terms and organiser on one page."
    },
    screens: [
      {
        title: "Discover",
        image: {
          src: "/images/oy-home.webp",
          width: 1374,
          height: 728
        },
        text: "Search by event, artist or venue, or start from a category."
      },
      {
        title: "Decide",
        image: {
          src: "/images/oy-tickets.webp",
          width: 1374,
          height: 868
        },
        text: "Each tier shows its price and order limit. Refund terms come before payment."
      },
      {
        title: "On a phone",
        image: {
          src: "/images/oy-m-tickets.webp",
          width: 482,
          height: 859
        },
        text: "The same event page, with the price and ticket button in reach."
      }
    ],
    screensNote: "Captured from OYAOH in December 2026.",
    featuresTitle: "What it does",
    features: [
      {
        title: "City-based discovery",
        text: "Events grouped by the city you choose."
      },
      {
        title: "Search and filters",
        text: "By event, artist, venue, category or status."
      },
      {
        title: "Ticket tiers",
        text: "Several prices per event, each with its own limit."
      },
      {
        title: "Saved plans",
        text: "Events and plans kept together."
      },
      {
        title: "Organiser profiles",
        text: "Each event links to its organiser."
      },
      {
        title: "Light and dark",
        text: "Both modes, on desktop and phone."
      }
    ],
    did: [
      "Built core features across the front end and back end",
      "Built sign-in and user accounts",
      "Worked with a senior backend engineer, a mobile developer and a product designer"
    ],
    stack: "Next.js"
  },
  {
    slug: "edmack",
    team: true,
    seo: {
      title: "EDMACK, Motorcycle Company Website",
      description: "A company website for a motorcycle sales and service business, with ordering and WhatsApp in reach. Built by Prosperity Adedayo with Gain Infinity."
    },
    name: "EDMACK",
    group: "Websites",
    type: "Company website",
    summary: "A company website for a motorcycle sales and service business.",
    role: "Web developer, with Gain Infinity",
    status: "Client work",
    tint: "#d6e5fb",
    image: {
      src: "/images/edmack.webp",
      width: 1600,
      height: 756
    },
    lead: "A website for EDMACK Nig. Limited that shows what the company sells and gives buyers a direct way to ask for it.",
    problem: {
      title: "The company had no consistent place online",
      text: "Customers had nowhere to see the products, understand the services or reach the right contact."
    },
    answer: {
      title: "Show the product, then the way to order",
      text: "The home page opens on the bikes with two choices: order, or look through the products. Contact by phone, email and WhatsApp stays close."
    },
    quote: "A company website has one job: take a buyer from interested to ordering. So on EDMACK, the bike comes first and the order button sits right beside it.",
    featuresTitle: "What the site includes",
    features: [
      {
        title: "Products and services",
        text: "What the company sells and maintains."
      },
      {
        title: "Order and enquiry",
        text: "A clear order button and a WhatsApp shortcut."
      },
      {
        title: "Company pages",
        text: "About and contact pages for buyers who want to check first."
      }
    ],
    did: [
      "Built the website with Gain Infinity",
      "Turned the company's products and services into clear pages",
      "Put ordering and WhatsApp within one click"
    ],
    stack: "HTML, CSS, JavaScript"
  },
  {
    slug: "scryptura",
    seo: {
      title: "Scryptura, Study Materials Platform",
      description: "Scryptura is Prosperity Adedayo's own product, where students find, request and share academic materials. See how it works and what it is built with."
    },
    name: "Scryptura",
    group: "Products",
    type: "Education product",
    summary: "A shared library of study materials for students.",
    role: "Creator and full-stack engineer",
    status: "New version coming",
    tint: "#e9e4fc",
    image: {
      src: "/images/sc-home.webp",
      width: 1342,
      height: 656
    },
    lead: "My own product. Students use it to find, request and share academic materials, and a new version is on the way.",
    problem: {
      title: "Good notes exist. Finding them is luck.",
      text: "Course materials move through group chats and personal drives. Next year's students start again."
    },
    answer: {
      title: "Treat a request as useful information",
      text: "Students search, ask for what is missing and share it back. Each request shows what the library lacks."
    },
    featuresTitle: "What it does",
    features: [
      {
        title: "Find",
        text: "Search academic materials in one place."
      },
      {
        title: "Request",
        text: "Ask for something that is not there yet."
      },
      {
        title: "Share",
        text: "Contribute materials for other students."
      }
    ],
    did: [
      "Created the product",
      "Built it full stack, from the interface to file storage"
    ],
    stack: "Next.js, TypeScript, Tailwind CSS, Cloudflare Workers, D1 and R2, Clerk"
  },
  {
    slug: "hireai",
    team: true,
    seo: {
      title: "HireAI, AI CV Screening Tool",
      description: "HireAI ranks CVs against a job description and explains each score. Prosperity Adedayo built the FastAPI backend in a team of four."
    },
    name: "HireAI",
    group: "Products",
    type: "AI hiring tool",
    summary: "Ranks CVs against a job description for small businesses.",
    role: "Backend, in a team of four",
    status: "Live demo",
    tint: "#d3dcec",
    image: {
      src: "/images/hireai.webp",
      width: 1373,
      height: 868
    },
    link: {
      href: "https://usehireai.vercel.app",
      label: "Visit HireAI"
    },
    code: "https://github.com/prosperityadedayo/hire-ai",
    lead: "Paste a job description, add up to five CVs, and get a ranked list with strengths, concerns and interview questions.",
    problem: {
      title: "Small businesses rarely have a recruiter",
      text: "Owners read every CV themselves, and it is hard to judge the tenth as fairly as the first."
    },
    answer: {
      title: "Judge every CV against the same description",
      text: "The tool reads each PDF, scores it against the role and explains the score, so a person can make the decision."
    },
    did: [
      "Set up the FastAPI backend",
      "Wrote the checks on uploaded input",
      "Built the analysis endpoint that scores each CV"
    ],
    stack: "Next.js, FastAPI, OpenAI"
  },
  {
    slug: "eagle",
    seo: {
      title: "Perfect Eagle, Accounting Firm Website",
      description: "A website for an accounting and business services firm, designed and developed by Prosperity Adedayo so clients can check services before they call."
    },
    name: "Perfect Eagle",
    group: "Websites",
    type: "Company website",
    summary: "A website for an accounting and business services firm.",
    role: "Design and development",
    status: "Live",
    tint: "#e3e8ee",
    image: {
      src: "/images/eagle.webp",
      width: 1600,
      height: 745
    },
    link: {
      href: "https://prosperityadedayo.github.io/perfect-eagle-complete-business-solution/",
      label: "Visit the website"
    },
    code: "https://github.com/prosperityadedayo/perfect-eagle-complete-business-solution",
    lead: "A clear public home for an accounting firm, so clients can check its services before they call.",
    featuresTitle: "What the site includes",
    features: [
      {
        title: "Services",
        text: "Bookkeeping, payroll, audit, registration and advice."
      },
      {
        title: "About",
        text: "Who the firm is and how it works."
      },
      {
        title: "Contact",
        text: "One clear next step on every page."
      }
    ],
    did: [
      "Page design",
      "Front-end development"
    ],
    stack: "HTML, CSS, JavaScript"
  },
  {
    slug: "sable",
    seo: {
      title: "Sable Suites, Hotel Management System",
      description: "A hotel management system for rooms, guests, reservations and staff, built with Python, Flask and MySQL by Prosperity Adedayo."
    },
    name: "Sable Suites",
    group: "Business systems",
    type: "Hotel system",
    summary: "Rooms, customers, reservations and staff for a hotel front desk.",
    role: "Design and development",
    status: "Code available",
    tint: "#ecdfd6",
    image: {
      src: "/images/sable.webp",
      width: 1600,
      height: 546
    },
    code: "https://github.com/prosperityadedayo/sable-suites",
    lead: "A hotel management system that replaces paper records with one shared place for rooms, guests and bookings.",
    featuresTitle: "What it does",
    features: [
      {
        title: "Two roles",
        text: "Separate dashboards for administrators and staff."
      },
      {
        title: "Rooms and reservations",
        text: "Add rooms and record bookings."
      },
      {
        title: "Customer records",
        text: "Guest details kept in one list."
      }
    ],
    did: [
      "Database design",
      "Application code and interface"
    ],
    stack: "Python, Flask, MySQL"
  },
  {
    slug: "store",
    seo: {
      title: "ProsperityStore, Online Store with Admin",
      description: "An online store with search, cart, checkout and an admin area, built with Python, Flask and MySQL by Prosperity Adedayo."
    },
    name: "ProsperityStore",
    group: "Business systems",
    type: "Online store",
    summary: "A store with search, cart, checkout and an admin area.",
    role: "Design and development",
    status: "Code available",
    tint: "#dbe7fb",
    image: {
      src: "/images/store.webp",
      width: 1600,
      height: 643
    },
    code: "https://github.com/prosperityadedayo/E-commerce_App",
    lead: "An online store for a small shop, with the customer side and the owner's side in one application.",
    featuresTitle: "What it does",
    features: [
      {
        title: "For customers",
        text: "Search, product pages, cart and checkout."
      },
      {
        title: "For the owner",
        text: "Add, edit and remove products with photos."
      },
      {
        title: "Orders",
        text: "See orders and mark them as delivered."
      }
    ],
    did: [
      "Database design",
      "Application code and interface"
    ],
    stack: "Python, Flask, MySQL"
  },
  {
    slug: "site",
    seo: {
      title: "How This Portfolio Was Built",
      description: "The design and code behind Prosperity Adedayo's portfolio: a physics ID card, a GitHub skyline and a daylight globe, without a 3D library."
    },
    name: "This portfolio",
    group: "Websites",
    type: "Personal website",
    summary: "The site you are using now, with parts you can pick up and turn.",
    role: "Design direction and development",
    status: "Personal work",
    tint: "#d9e2ff",
    image: {
      src: "/images/site.webp",
      width: 1600,
      height: 1000
    },
    lead: "This website is a sample of my work. Pick up the card, turn the skyline and spin the globe.",
    problem: {
      title: "A list of skills proves very little",
      text: "Anyone can write \"attention to detail\". A visitor needs something they can judge in the first minute."
    },
    answer: {
      title: "Make the site itself the evidence",
      text: "Each interactive piece does a job. The card introduces me, the skyline shows a year of work and the globe answers a question about time zones."
    },
    featuresTitle: "What to try",
    features: [
      {
        title: "Throw the ID card",
        text: "The strap is a small physics simulation. No 3D library is used."
      },
      {
        title: "Turn the skyline",
        text: "A year of real GitHub activity, drawn block by block."
      },
      {
        title: "Change city on the globe",
        text: "More than 7,000 cities, with real daylight and the real time."
      },
      {
        title: "Set a budget",
        text: "The form handles any currency and says exactly what is missing."
      },
      {
        title: "Use only a keyboard",
        text: "Menus, projects and forms all work without a mouse."
      },
      {
        title: "Turn off motion",
        text: "The effects stay still for people who prefer that."
      }
    ],
    did: [
      "Design direction",
      "Front-end development"
    ],
    stack: "Next.js, TypeScript, CSS"
  }
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** For slugs written by hand in this codebase. Throws at build time if one is misspelt. */
export const mustGetProject = (slug: string) => {
  const project = getProject(slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
};
