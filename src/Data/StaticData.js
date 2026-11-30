
export const portfolioData = {
  // PERSONAL INFORMATION
  personal: {
    firstName: "Praveen",
    lastName: "Rajput",
    fullName: "Praveen Rajput",
    role: "Frontend Developer & Web Designer",
    availability: "Open to new opportunities",
    description:
      "I turn ideas into clean, responsive and engaging web experiences. I enjoy building thoughtful interfaces, working with modern frontend tools, and making the details feel right.",
    logoText: "praveen.rajput",
    profileImage: "assets/profile.jpg",
    monogram: "PR",
    location: "India · IST",
    email: "YOUR_EMAIL_HERE",
    github: "https://github.com/AsBorn007",
    linkedin: "YOUR_LINKEDIN_URL",
  },

  // THEME: COLORS, FONTS & GLOBAL SETTINGS
  theme: {
    colors: {
      background: "#080D17",
      surface: "#101827",
      surfaceSecondary: "#131E30",
      text: "#F2F5FB",
      muted: "#94A3B8",
      line: "rgba(148,163,184,.15)",
      accent: "#69E3C0",
      accentSecondary: "#74A9FF",
      buttonText: "#07140F",
      availabilityText: "#B5F6DF",
      heroRole: "#C5D2E6",
      photoPlaceholder: "#AABBD2",
      photoCaption: "#A8B5C9",
      floatingCard: "#121D2D",
      photoBackgroundStart: "#182740",
      photoBackgroundEnd: "#101827",

      projectVisuals: [
        "#264B65",
        "#31524D",
        "#3A355F",
        "#4A3C2A",
        "#254D61",
        "#364C67",
      ],

      skillText: "#C7D3E3",
      processArrow: "#52647A",
      formBackground: "#0B1320",
      formLabel: "#BAC8D9",
      projectTagText: "#AABBD2",
      buttonHoverGlow: "rgba(105,227,192,.18)",
      accentBorder: "rgba(105,227,192,.4)",
      accentBorderSoft: "rgba(105,227,192,.22)",
      accentBorderHover: "rgba(105,227,192,.45)",
      accentGlow: "rgba(105,227,192,.1)",
      accentSurface: "rgba(105,227,192,.06)",
      accentSurfaceSoft: "rgba(105,227,192,.04)",
      accentSurfaceIcon: "rgba(105,227,192,.09)",
      accentSurfaceSkill: "rgba(105,227,192,.12)",
      blueSurface: "rgba(116,169,255,.08)",
      blueBorder: "rgba(116,169,255,.22)",
      gridDot: "rgba(116,169,255,.12)",
      whiteSurface: "rgba(255,255,255,.025)",
      whiteSurfaceSoft: "rgba(255,255,255,.02)",
      whiteSurfaceSkill: "rgba(255,255,255,.035)",
      whiteBorder: "rgba(255,255,255,.18)",
      whiteBorderSoft: "rgba(255,255,255,.12)",
      darkOverlay: "rgba(8,13,23,.78)",
      darkOverlaySoft: "rgba(8,13,23,.28)",
      darkOverlayGlass: "rgba(8,13,23,.65)",
      navGlass: "rgba(8,13,23,.88)",
      navMobileGlass: "rgba(8,13,23,.97)",
      shadow: "rgba(0,0,0,.32)",
      shadowSoft: "rgba(0,0,0,.25)",
      shadowHover: "rgba(0,0,0,.2)",
      focusGlow: "rgba(105,227,192,.07)",
      pulseGlow: "rgba(105,227,192,0)",
    },

    fonts: {
      body: "'DM Sans', sans-serif",
      heading: "'Space Grotesk', sans-serif",
      googleFontsUrl:
        "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
    },

    layout: {
      maxWidth: "1160px",
      sectionPadding: "100px 0",
      scrollOffset: "90px",

      borderRadius: {
        small: "6px",
        medium: "9px",
        large: "12px",
        card: "17px",
        section: "18px",
        heroPhoto: "24px",
      },
    },

    animation: {
      revealDuration: ".65s",
      revealDistance: "22px",
      floatDuration: "5s",
      pulseDuration: "1.8s",
      transition: ".25s",
      reducedMotionQuery: "(prefers-reduced-motion: reduce)",
    },
  },

  // NAVBAR
  navigation: {
    links: [
      { name: "About", href: "#about" },
      { name: "Projects", href: "#projects" },
      { name: "Tech Stack", href: "#stack" },
      { name: "Process", href: "#process" },
      { name: "Contact", href: "#contact" },
    ],

    hireButton: {
      label: "Let's talk ↗",
      href: "#contact",
    },

    mobileMenuLabel: "Toggle menu",
  },

  // HERO / BANNER
  hero: {
    badge: "Open to new opportunities",
    role: "Frontend Developer & Web Designer",

    titleLines: [
      { text: "Hey, I'm", style: "normal" },
      { text: "Praveen", style: "accent" },
      { text: "Rajput.", style: "outline" },
    ],

    description:
      "I turn ideas into clean, responsive and engaging web experiences. I enjoy building thoughtful interfaces, working with modern frontend tools, and making the details feel right.",

    buttons: [
      {
        label: "Explore my work ↗",
        href: "#projects",
        type: "primary",
      },
      {
        label: "Hire me",
        href: "#contact",
        type: "ghost",
      },
    ],

    socialLinks: [
      {
        name: "GitHub",
        label: "GitHub ↗",
        url: "https://github.com/AsBorn007",
      },
      {
        name: "LinkedIn",
        label: "LinkedIn ↗",
        url: "YOUR_LINKEDIN_URL",
      },
      {
        name: "Email",
        label: "Email ↗",
        url: "mailto:YOUR_EMAIL_HERE",
      },
    ],

    currentlyWorkingWith: [
      "React",
      "Shopify",
      "JavaScript",
      "Tailwind CSS",
      "Figma",
    ],
  },

  // PROFILE CARD / HERO IMAGE
  profileCard: {
    image: "src/assets/profile-image.png",

    placeholder: {
      monogram: "PR",
      text: "Add your photo at assets/profile.jpg",
    },

    name: "Praveen Rajput",
    role: "Frontend Developer",
    captionLocation: "India · IST",

    floatingCards: [
      {
        label: "MY FOCUS",
        value: "UI · Code · UX",
        position: "top-left",
      },
      {
        label: "BUILDING WITH",
        value: "React & Shopify",
        position: "bottom-right",
      },
    ],
  },

  // ABOUT SECTION
  about: {
    eyebrow: "A little about me",

    title: {
      firstLine: "Design-minded.",
      secondLine: "Developer at heart.",
    },

    paragraphs: [
      "I'm a frontend developer and web designer who works across websites, ecommerce experiences and CMS-based projects. My day-to-day work includes turning designs into responsive interfaces, customizing platforms, integrating apps and improving existing websites.",

      "I'm currently strengthening my React skills and learning to build more complete applications — from routing and API integration to form validation, state management and authentication.",
    ],

    facts: [
      {
        title: "Frontend",
        description: "Interfaces & responsive UI",
      },
      {
        title: "E-commerce",
        description: "Shopify & CMS platforms",
      },
      {
        title: "Design to code",
        description: "Figma implementation",
      },
      {
        title: "Always learning",
        description: "React application development",
      },
    ],

    note:
      "My goal: build real projects, write maintainable code, and keep improving with every release.",

    sideTitle: "What I can help with",

    focusItems: [
      {
        icon: "⌘",
        title: "Frontend development",
        description:
          "Responsive websites and reusable UI components with HTML, CSS, JavaScript and React.",
      },
      {
        icon: "◇",
        title: "Shopify & CMS",
        description:
          "Store customization, theme sections, app integration and content-driven websites.",
      },
      {
        icon: "✦",
        title: "UI implementation",
        description:
          "Translating Figma designs into clean, responsive and polished interfaces.",
      },
      {
        icon: "↗",
        title: "Website improvements",
        description:
          "Bug fixes, layout refinements, responsive issues and existing-site updates.",
      },
    ],
  },

  // PROJECTS
  projects: {
    eyebrow: "Selected work",
    title: "Things I've worked on.",

    description:
      "A mix of client work, ecommerce builds, interface experiments and projects I'm developing to grow my skills.",

    githubButton: {
      label: "More on GitHub ↗",
      url: "https://github.com/AsBorn007",
    },

    items: [
      {
        id: "aveniq",
        type: "Frontend · Practice",
        title: "AVENIQ — Ecommerce UI",

        description:
          "A modern ecommerce storefront concept with reusable components, product-focused layouts, responsive navigation and a polished shopping experience.",

        tags: [
          "React",
          "React Router",
          "Tailwind CSS",
          "Swiper",
        ],

        icon: "🛍️",
        visual: "visual-1",

        links: {
          live: "https://en.wikipedia.org/wiki/Avena",
          code: "YOUR_AVENIQ_REPOSITORY_URL",
        },
      },

      {
        id: "shopify-store-experiences",
        type: "Shopify · Client work",
        title: "Shopify Store Experiences",

        description:
          "Storefront updates, theme customization, app integrations, landing pages and responsive improvements for ecommerce clients.",

        tags: [
          "Shopify",
          "Liquid",
          "HTML/CSS",
          "JavaScript",
        ],

        icon: "🧩",
        visual: "visual-2",

        links: {
          details: "YOUR_PROJECT_DETAILS_URL",
        },
      },

      {
        id: "ymm-search-app",
        type: "Shopify App · Deployment",
        title: "YMM Search App",

        description:
          "Worked with a Shopify-based vehicle fitment application, staging environment, Git workflow, merge updates and deployment process.",

        tags: [
          "Shopify",
          "Node.js",
          "Git",
          "PM2",
        ],

        icon: "🚘",
        visual: "visual-3",

        links: {
          details: "YOUR_PROJECT_DETAILS_URL",
        },
      },

      {
        id: "client-questionnaire",
        type: "Forms · Workflow",
        title: "Client Questionnaire Automation",

        description:
          "Multi-step forms, conditional logic, email sequences and PDF-friendly layouts designed to improve client onboarding workflows.",

        tags: [
          "Jotform",
          "Form Logic",
          "Email Automation",
          "PDF",
        ],

        icon: "📝",
        visual: "visual-4",

        links: {
          details: "YOUR_PROJECT_DETAILS_URL",
        },
      },

      {
        id: "formio-document-mapping",
        type: "Form builder · Integration",
        title: "Form.io & Document Mapping",

        description:
          "Custom court-related forms, field-key mapping, document templates and testing workflows for integration with an existing system.",

        tags: [
          "Form.io",
          "JSON",
          "Data Mapping",
          "Forms",
        ],

        icon: "⚖️",
        visual: "visual-5",

        links: {
          details: "YOUR_PROJECT_DETAILS_URL",
        },
      },

      {
        id: "react-app-experiments",
        type: "React · Learning project",
        title: "React App Experiments",

        description:
          "Hands-on applications exploring API requests, routing, reusable components, form handling, validation and user authentication.",

        tags: [
          "React",
          "REST API",
          "React Hook Form",
          "Zod",
        ],

        icon: "⚛️",
        visual: "visual-6",

        links: {
          live: "YOUR_REACT_DEMO_URL",
          code: "YOUR_REACT_REPOSITORY_URL",
        },
      },
    ],
  },

  // TECH STACK
  techStack: {
    eyebrow: "Tools of the trade",
    title: "My tech stack.",

    description:
      "The tools I use in my current work, plus technologies I'm actively learning and applying in personal projects. I believe tools matter most when they solve the right problem.",

    groups: [
      {
        id: "core",
        icon: "⌨",
        title: "Core",
        skills: [
          "HTML5",
          "CSS3",
          "JavaScript ES6+",
        ],
      },

      {
        id: "css-ui",
        icon: "◈",
        title: "CSS & UI",
        skills: [
          "Tailwind CSS",
          "Bootstrap",
          "Responsive Design",
        ],
      },

      {
        id: "react",
        icon: "⚛",
        title: "React Ecosystem",
        skills: [
          "React",
          "React Router",
          "Redux Toolkit",
          "TanStack Query",
          "React Hook Form",
          "Zod",
        ],
      },

      {
        id: "animation",
        icon: "✧",
        title: "Animation",
        skills: [
          "Framer Motion",
          "GSAP",
        ],
      },

      {
        id: "cms-ecommerce",
        icon: "🛒",
        title: "CMS & Ecommerce",
        skills: [
          "Shopify",
          "WordPress",
          "Webflow",
          "BigCommerce",
        ],
      },

      {
        id: "workflow-design",
        icon: "⚒",
        title: "Workflow & Design",
        skills: [
          "Git",
          "GitHub",
          "Figma",
          "Photoshop",
          "VS Code",
          "REST APIs",
        ],
      },
    ],
  },

  // WORK PROCESS
  process: {
    eyebrow: "How I work",
    title: "From idea to launch.",

    description:
      "A straightforward process that keeps the work clear, collaborative and moving forward.",

    steps: [
      {
        number: "01",
        phase: "DISCOVER",
        title: "Understand",
        description:
          "Clarify goals, audience, requirements and what success should look like.",
      },

      {
        number: "02",
        phase: "PLAN",
        title: "Design & structure",
        description:
          "Plan the layout, content flow, components and responsive behavior.",
      },

      {
        number: "03",
        phase: "BUILD",
        title: "Develop",
        description:
          "Implement the UI, functionality and integrations with clean, maintainable code.",
      },

      {
        number: "04",
        phase: "SHIP",
        title: "Test & deliver",
        description:
          "Check responsive layouts, fix issues, polish details and prepare for launch.",
      },
    ],
  },

  // CONTACT SECTION
  contact: {
    eyebrow: "Have a project in mind?",

    title: [
      "Let's build something good.",
    ],

    description:
      "Need a website, storefront improvement, frontend help or someone to turn a design into reality? Tell me what you're working on.",

    details: [
      {
        icon: "✉",
        label: "Email",
        value: "pk175040@gmail.com",
        href: "mailto:pk175040@gmail.com",
      },

      {
        icon: "⌘",
        label: "GitHub",
        value: "AsBorn007 ↗",
        href: "https://github.com/AsBorn007",
      },
    ],

    form: {
      title: "Tell me about your project",

      description:
        "Fill this in and it will open an email draft addressed to me.",

      fields: [
        {
          name: "name",
          label: "Your name",
          type: "text",
          placeholder: "Name",
          required: true,
        },

        {
          name: "email",
          label: "Email address",
          type: "email",
          placeholder: "you@example.com",
          required: true,
        },

        {
          name: "service",
          label: "What do you need?",
          type: "select",

          options: [
            "Website / Frontend Development",
            "Shopify Store / Customization",
            "UI Design Implementation",
            "React Application",
            "Website Fixes / Improvements",
            "Other",
          ],
        },

        {
          name: "message",
          label: "Project details",
          type: "textarea",
          placeholder:
            "A little about your project, timeline and goals...",
          required: true,
        },
      ],

      submitLabel: "Send project inquiry ↗",

      note:
        "This form uses your email app to prepare the message. No data is stored on this website.",

      emailSubjectPrefix: "Portfolio inquiry: ",
      recipientEmail: "YOUR_EMAIL_HERE",
    },
  },

  // FOOTER
  footer: {
    brand: "praveen.rajput",
    copyrightText: "Designed & built with care",

    links: [
      {
        label: "Back to top ↑",
        href: "#home",
      },
      {
        label: "GitHub ↗",
        href: "https://github.com/AsBorn007",
      },
    ],
  },
};
