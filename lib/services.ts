export type Service = {
  /** Used by links such as /services#websites */
  id: string;
  /** The page address: /services/slug */
  slug: string;
  name: string;
  short: string;
  text: string;
  includes: string[];
  /** Slugs from lib/projects.ts */
  related: [string, string];
  /** What Google shows. Keep titles under 60 characters and descriptions under 160. */
  seo: { title: string; description: string };
  heading: string;
  intro: string;
  signs: { title: string; items: string[] };
  parts: { title: string; text: string }[];
  /** How real projects show it, by project slug */
  evidence: [slug: string, text: string][];
  questions: [question: string, answer: string][];
};

export const services: Service[] = [
  {
    id: "websites",
    slug: "website-development",
    name: "Websites",
    short: "Turn visitors into enquiries and orders.",
    text: "Turn visitors into enquiries and orders, with a site that explains what you sell and makes buying it easy.",
    includes: [
      "Business and company websites",
      "Landing pages for a launch or campaign",
      "Rebuilds of slow or dated sites",
    ],
    related: ["edmack", "eagle"],
    seo: {
      title: "Business Website Developer",
      description: "Business websites, landing pages and rebuilds that turn visitors into enquiries and orders. Built by freelance developer Prosperity Adedayo.",
    },
    heading: "Business website development",
    intro: "A business website has one job: take a visitor from interested to getting in touch or placing an order. I design and build the site around that.",
    signs: {
      title: "A new website pays off when",
      items: [
        "People ask what you do, even after visiting your site",
        "Visitors leave without calling, writing or ordering",
        "The site is slow, dated or hard to use on a phone",
        "You have a launch or campaign with nowhere to send people",
      ],
    },
    parts: [
      { title: "A clear message", text: "What you sell, who it is for and why to choose you, in the first screen." },
      { title: "One obvious next step", text: "Order, call, write or book, always within reach." },
      { title: "Built for phones first", text: "Text, buttons and forms that work on a small screen." },
      { title: "Fast pages", text: "Light code and properly sized images, so people don't wait." },
      { title: "Ready for Google", text: "Page titles, descriptions, a sitemap and structured data from day one." },
      { title: "Yours to keep", text: "The code and accounts move to you at handover, with notes." },
    ],
    evidence: [
      ["edmack", "The home page opens on the motorcycles, with the order button right beside them and WhatsApp close by."],
      ["eagle", "An accounting firm's services, laid out so clients can check them before they call."],
    ],
    questions: [
      ["Can you rebuild my existing website?", "Yes. I start with what works and what is costing you enquiries, then rebuild the parts that matter. Old addresses are redirected, so links and search results still lead somewhere useful."],
      ["Will my website show up on Google?", "I build in what Google needs to read and list a site. Nobody can honestly promise a position, because that also depends on your competition, your content and who links to you."],
      ["What do you need from me to start?", "What you sell, who buys it and what you want visitors to do. A logo, photos and any existing text help, but we can work out what is missing together."],
    ],
  },
  {
    id: "apps",
    slug: "web-application-development",
    name: "Web applications",
    short: "Launch a product you can charge for.",
    text: "Launch a product you can charge for, from the first screen to accounts, data and payments.",
    includes: [
      "SaaS products and first versions for startups",
      "Customer portals and online stores",
      "Consumer products with accounts, search and content",
    ],
    related: ["remitovate", "scryptura"],
    seo: {
      title: "Web App and SaaS Developer",
      description: "Web applications, SaaS products and startup MVPs built with Next.js, TypeScript and PostgreSQL by full-stack developer Prosperity Adedayo.",
    },
    heading: "Web application development",
    intro: "I take a product from an idea to something people can sign up for: the screens, the database, the accounts and the code that holds it together.",
    signs: {
      title: "This fits when",
      items: [
        "You have a product idea and need a first version people can use",
        "Your customers need to sign in and do things for themselves",
        "A spreadsheet or no-code tool has reached its limit",
        "You need one developer for the front end and the back end",
      ],
    },
    parts: [
      { title: "A first version that earns", text: "The smallest set of features someone would pay for, built first." },
      { title: "Accounts and permissions", text: "Sign-up, sign-in and rules for who can see and change what." },
      { title: "A database built to last", text: "Data structured so new features fit in without a rewrite." },
      { title: "Customer data kept apart", text: "Ownership checked in the code and again inside the database." },
      { title: "AI where it helps", text: "Used to save people typing or reading, with a fallback when it fails." },
      { title: "Launch and handover", text: "Deployed, documented and handed over with full access." },
    ],
    evidence: [
      ["remitovate", "An invoicing product with accounts, customers, invoices, PDFs and reminders. I built it from an empty folder to a live app."],
      ["scryptura", "My own product for students to find, request and share study materials, built full stack."],
      ["oyaoh", "Event discovery and ticketing, built with a team. I worked across the front end and back end."],
    ],
    questions: [
      ["Can you build an MVP for my startup?", "Yes. We agree the one thing the product must do well, build that first and put it in front of real users. Everything else waits until you know it is needed."],
      ["What technology do you use?", "Usually Next.js, TypeScript and PostgreSQL for new products, or Python with Django or Flask when that suits the work better. If your team already has a stack, I work with it."],
      ["Do I own the code?", "Ownership is agreed in writing before work begins, along with scope, milestones and payment terms."],
    ],
  },
  {
    id: "systems",
    slug: "business-management-systems",
    name: "Business systems",
    short: "Stop losing money to paper, spreadsheets and missed follow-ups.",
    text: "Stop losing money to paper, spreadsheets and missed follow-ups, with one system everyone works from.",
    includes: [
      "Management systems with roles and permissions",
      "Dashboards and admin areas",
      "Records and approvals in one workflow",
    ],
    related: ["sable", "store"],
    seo: {
      title: "Custom Business Management Systems",
      description: "Custom systems for bookings, stock, orders, records and staff that replace paper and spreadsheets. Built by developer Prosperity Adedayo.",
    },
    heading: "Custom business management systems",
    intro: "When records live in notebooks, chats and five versions of one spreadsheet, money slips out quietly. I build one system that matches how your business already works.",
    signs: {
      title: "You need one when",
      items: [
        "Bookings, stock or payments are tracked on paper or in spreadsheets",
        "Two people regularly have two different answers",
        "Follow-ups and late payments get missed",
        "You can't see how the business is doing without asking around",
      ],
    },
    parts: [
      { title: "One place for records", text: "Customers, bookings, stock, orders or staff, searchable and up to date." },
      { title: "Roles for each person", text: "Staff see what they need. Managers see everything." },
      { title: "A dashboard you will open", text: "The few numbers that tell you what needs attention today." },
      { title: "Approvals with a trail", text: "Who asked, who agreed and when." },
      { title: "Your own process", text: "Built around your steps, not a generic product's." },
      { title: "Moving over", text: "A plan for bringing your existing records across, agreed in the scope." },
    ],
    evidence: [
      ["sable", "A hotel system with rooms, guests and reservations in one place, and separate dashboards for administrators and staff."],
      ["store", "An online store with an admin area for products, orders and deliveries."],
      ["remitovate", "One screen shows what has been paid, what is owed and what is late."],
    ],
    questions: [
      ["Is custom software better than an off-the-shelf product?", "Not always. If a ready-made product fits how you work, I will tell you. Custom makes sense when you pay for features you don't use, or bend your process around someone else's software."],
      ["Can my staff use it on their phones?", "Yes. These are web systems, so they open in a browser on a phone, tablet or computer. There is nothing to install."],
      ["Can we start small?", "Yes, and I recommend it. Start with the one process that costs you the most, then add the next once people are using it."],
    ],
  },
  {
    id: "existing",
    slug: "website-and-app-improvements",
    name: "Existing products",
    short: "Fix what is costing you customers.",
    text: "Fix what is costing you customers, and add what they keep asking for.",
    includes: [
      "New features, repairs and performance",
      "AI features and connections to other services",
      "Maintenance, and overflow work for agencies",
    ],
    related: ["hireai", "oyaoh"],
    seo: {
      title: "Website and App Fixes and Features",
      description: "New features, repairs, speed and AI for websites and apps you already have, plus overflow work for agencies. By developer Prosperity Adedayo.",
    },
    heading: "Website and app improvements",
    intro: "You already have a product. I find what is losing you customers, fix it, and add the features they keep asking for, without starting again.",
    signs: {
      title: "Bring me in when",
      items: [
        "Pages are slow or break on some phones",
        "Your last developer has moved on",
        "Customers keep asking for the same missing feature",
        "Your agency has more work than hands",
      ],
    },
    parts: [
      { title: "A clear first look", text: "I read the code and tell you what I found, in plain words." },
      { title: "Repairs", text: "Broken forms, layouts, sign-ins and errors, with the cause fixed." },
      { title: "Speed", text: "Lighter pages, better images and quicker database queries." },
      { title: "New features", text: "Added in the style of the code you already have." },
      { title: "AI and integrations", text: "Connections to the services your product needs." },
      { title: "Agency support", text: "I join your repository, your tools and your review process." },
    ],
    evidence: [
      ["hireai", "I joined a team of four and built the backend that checks uploads and scores each CV."],
      ["oyaoh", "Core features across the front end and back end, working with a backend engineer, a mobile developer and a designer."],
    ],
    questions: [
      ["Can you work on code someone else wrote?", "Yes. I read it first, tell you what state it is in, and only suggest replacing something when repairing it would cost you more."],
      ["Do you work with agencies?", "Yes. I can take a whole piece of work or join your team for part of it, using your repository, tools and review process."],
      ["Can you maintain my website after the work is done?", "Continued maintenance can be arranged separately, with what it covers agreed in writing."],
    ],
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
