/**
 * Central Content Data File
 * 
 * This file contains all user-facing text content for the VisuaLit website.
 * Separating content from components allows for easy updates without touching code.
 * 
 * Structure:
 * - navLinks: Navigation menu items
 * - hero: Hero section content
 * - about: About section content
 * - features: Features section content
 * - achievements: Achievements/awards section content
 * - pricing: Pricing plans and features
 * - demo: Demo dialog content
 * - footer: Footer links and contact information
 */

export const contentData = {
  // Navigation Links
  navLinks: [
    { title: 'Home', href: '#home' },
    { title: 'About', href: '#about' },
    { title: 'Features', href: '#feature' },
    { title: 'Pricing', href: '#pricing' },
    { title: 'Story', href: '#our-story' },
    { title: 'Achievements', href: '#achievement' }
  ],

  // Hero Section
  hero: {
    badge: {
      icon: "Sparkles",
      text: "AI-Powered Reading App"
    },
    title: {
      line1: "Read.",
      line2: "Visualize.",
      line3: "Understand."
    },
    subtitle: "VisualIt transforms ordinary text into vivid visuals, dynamic audio, and multi-sensory storytelling — powered by AI that understands your book as deeply as you do.",
    featurePills: [
      { icon: "Eye", text: "Real-time Visualization" },
      { icon: "BookOpen", text: "Smart Reading" }
    ],
    ctaButtons: {
      primary: {
        text: "Get Started Free",
        icon: "Download"
      },
      secondary: {
        text: "Watch How It Works",
        icon: "Play"
      }
    },

  },

  // About Section
  about: {
    title: "Reading Reimagined",
    subtitle: "We're transforming the way people read and understand content by bringing text to life through intelligent AI-powered visualizations. No more struggling to imagine complex concepts.",
    values: [
      {
        icon: "Target",
        title: "Our Mission",
        description: "To fundamentally improve reading accessibility and engagement for a new generation of readers"
      },
      {
        icon: "Users",
        title: "Our Team",
        description: "A passionate group of innovators, designers, and engineers dedicated to creating the future of reading."
      },
      {
        icon: "Zap",
        title: "Our Vision",
        description: "A future where reading is an engaging, accessible, and multi-sensory experience for everyone, including those who find traditional books a barrier"
      },
      {
        icon: "Award",
        title: "Our Values",
        description: "Innovation, accessibility, and user engagement are at the core of everything we build, from our AI pipeline to our final user interface"
      }
    ],
    story: {
      title: "Our Story",
      paragraphs: [
        "Built in a Classroom. Growing into a Movement.** We started VisualIt as a simple university project — just a group of friends trying to complete a module. But during our research, something became painfully clear:",
        "For many people, reading is a barrier, not a gateway. Traditional books lack the engagement young minds need. Neurodivergent learners struggle with comprehension. Busy readers can’t find the time or focus. And the magic of reading is fading for too many.",
        "So our “project” found its purpose. We discovered the power of combining AI-driven visuals, rich audio, and clean UI to create a reading experience that feels alive. When the semester ended, we made a decision:",
        "This wasn’t just a grade. This was a mission. Today, VisualIt is our commitment to reimagining reading — making it more immersive, more inclusive, and more inspiring for every kind of reader."
      ]
    }
  },

  // Features Section
  features: {
    badge: {
      icon: "Sparkles",
      text: "VisuaLit Features"
    },
    title: "A New Way to Experience Stories",
    subtitle: "Our AI-driven features transform static ebooks into immersive, multi-sensory journeys designed for the next generation of readers.",
    items: [
      {
        icon: "Image",
        title: "AI Character & Scene Visualization",
        description: "See your story come alive. VisualIt generates stunning images of characters, worlds, and key scenes — completely unique to the book you're reading.",
        gradient: "from-purple-500 to-pink-500"
      },
      {
        icon: "SpeakerWave",
        title: "Immersive Multi-Voice Audiobooks",
        description: "Not just narration — a full cast. AI assigns unique voices to characters, turning every chapter into an audio drama.",
        gradient: "from-blue-500 to-cyan-500"
      },
      {
        icon: "BookOpen",
        title: "Enhanced UI + Smart Dictionary",
        description: "Tap. Learn. Keep reading. A clean, modern reading interface with an integrated dictionary that teaches without interrupting your flow.",
        gradient: "from-green-500 to-emerald-500"
      },
      {
        icon: "DevicePhoneMobile",
        title: "Cross-Platform (iOS & Android)",
        description: "Built with Flutter for a seamless, native reading experience on any device.",
        gradient: "from-yellow-500 to-orange-500"
      },
      {
        icon: "Heart",
        title: "Designed for Accessibility",
        description: "Created for struggling readers and neurodivergent users — with integrated visual + auditory aids that make comprehension effortless.",
        gradient: "from-pink-500 to-rose-500"
      },
      {
        icon: "Fire",
        title: "Reading Streaks & Gamification",
        description: "Stay motivated with streaks, achievements, and progress tracking that make reading addictively fun.",
        gradient: "from-red-500 to-orange-500"
      },
      {
        icon: "Brain",
        title: "Advanced AI (spaCy + BookNLP)",
        description: "Our intelligent NLP pipeline accurately identifies characters, scenes, relationships, and emotions — powering VisualIt’s immersive experience.",
        gradient: "from-indigo-500 to-purple-500"
      },
      {
        icon: "Sparkles",
        title: "Creative 'Brainrot' Audio Format",
        description: "A unique, creative audiobook format designed specifically to engage and capture the attention of younger generations.",
        gradient: "from-purple-500 to-pink-500"
      }
    ]
  },

  // Achievements Section
  achievements: {
    title: "Validation & Achievements",
    items: [
      "1st Runners Up - CodeSprint X",
      "First Place - Cisco Technopreneur Challenge 2025",
      "Investor's Choice Award - SLIIT CODEFEST",
      "Finalist - NBQSA 2025"
    ],
    // Legacy awards data (kept for backward compatibility with existing component)
    awards: [
      {
        id: 1,
        image: '/images/CuttingEdge.jpeg',
        title: 'Cutting Edge Innovation Award',
        description: 'In the Project Showcase category at IIT\'s Cutting Edge event, VisuaLit secured Third Place. This award recognized the quality, completeness, and innovative spirit of our early-stage project.'
      },
      {
        id: 2,
        image: '/images/CodeSprint.jpeg',
        title: 'CodeSprint Excellence Award',
        description: 'VisuaLit was awarded 1st Runners Up. This achievement at the IEEE Student Branch of IIT\'s competition was a powerful validation of our technology and its performance against a highly competitive field.'
      },
      {
        id: 3,
        image: '/images/CodeFest.jpeg',
        title: 'SLIIT CodeFest Recognition',
        description: 'We were honored to receive recognition at SLIIT CODEFEST, highlighting both the technical innovation and community impact of our project.'
      }
    ],
    stats: [
      { value: "5+", label: "Awards Won" },
      { value: "50+", label: "Satisfied Judges" },
      { value: "95%", label: "Satisfaction Rate" }
    ]
  },

  // Pricing Section
  pricing: {
    title: "Simple, Transparent Pricing",
    subtitle: "Choose the plan that best fits your reading journey.",
    billingToggle: {
      monthly: "Monthly",
      annually: "Annually (Save 16%)"
    },
    plans: [
      {
        id: "free",
        title: "Free",
        description: "Access the core reading experience and discover a new way to read.",
        monthlyPrice: 0,
        annuallyPrice: 0,
        buttonText: "Start for Free",
        billingNote: {
          monthly: "Always free",
          annually: "Always free"
        },
        features: [
          "Standard Ebook Reader",
          "Smart Dictionary",
          "Community & Streak tracking",
          "Browse Marketplace",
          "Limited AI Visualizations",
          "Standard Text-to-Speech Audio"
        ],
        link: "#"
      },
      {
        id: "premium",
        title: "Premium",
        description: "Unlock unlimited AI experiences.",
        monthlyPrice: 6.99,
        annuallyPrice: 69.90,
        badge: "Best Value",
        buttonText: "Go Premium",
        billingNote: {
          monthly: "Billed monthly",
          annually: "Billed in one annual payment"
        },
        features: [
          "Everything in Free, plus",
          "  Unlimited AI character & scene visuals",
          "  Full multi-speaker audio",
          "  Customizable visualization styles",
          "  Priority support",
          "  Full-access AI engine",
        ],
        link: "#"
      }
    ]
  },

  // Demo Dialog
  demo: {
    title: "VisuaLit Demo",
    description: "See how VisuaLit transforms your reading experience",
    placeholderMessage: "Demo video coming soon",
    placeholderSubtext: "Experience real-time content visualization",
    defaultProfile: {
      fullName: "Manoj",
      email: "manoj@example.com"
    }
  },

  // Team Section
  team: {
    title: "Meet the Team",
    subtitle: "The people building the future of reading",
    members: [
      {
        name: "Raqeeb Rameez",
        role: "Project Lead & Technical Oversight",
        bio: "Leading the overall vision, strategy, and technical direction of VisuaLit."
      },
      {
        name: "Ahamed Usman",
        role: "DevOps & Business Development",
        bio: "Managing cloud infrastructure and driving business growth."
      },
      {
        name: "Amher Hassan",
        role: "Marketing, Frontend & Design",
        bio: "Crafting beautiful user experiences and growing our community."
      },
      {
        name: "Gowry Vikkash",
        role: "Frontend, Flutter & IT",
        bio: "Building cross-platform experiences and managing IT infrastructure."
      }
    ]
  },

  // Technical Section (GCP Requirement)
  technical: {
    title: "For Technologists",
    architecture: "VisuaLit is built on a modern microservice architecture. Our Flutter app communicates with a scalable backend (FastAPI, Python) and specialized AI models.",
    gcpNeed: "We are leveraging Google Cloud Run for our base API and NLP compute, and GPU-enabled containers for real-time image and audio generation. This requires a robust cloud infrastructure, which is why we are applying to the GCP Startup Program.",
    stage: "The VisuaLit app is currently in a production-ready Closed Beta on the Google Play Store. You can view our Privacy Policy [here](/privacy-policy)."
  },

  // Investor Section (GCP Requirement)
  investor: {
    title: "For Investors & Partners",
    problem: "Digital reading is static, leading to reader fatigue and low engagement. Accessibility is often an afterthought.",
    solution: "VisuaLit transforms static ebooks into dynamic, multi-sensory experiences with AI-generated visuals and multi-speaker audio, making reading more immersive and accessible for everyone.",
    model: "Our business model is a freemium SaaS application. Users get a free tier, with monetization via monthly subscriptions and a 'credit system' for on-demand generative AI features."
  },

  // Footer
  footer: {
    newsletter: {
      title: "Stay Connected",
      description: "Join our newsletter for the latest updates and exclusive offers.",
      placeholder: "Enter your email",
      buttonLabel: "Subscribe"
    },
    quickLinks: {
      title: "Quick Links",
      links: [
        { text: "Home", href: "#home" },
        { text: "Features", href: "#feature" },
        { text: "Pricing", href: "#pricing" },
        { text: "Achievement", href: "#achievement" },
        { text: "About", href: "#about" },
        { text: "Privacy Policy", href: "/privacy-policy" }
      ]
    },
    contact: {
      title: "Contact Us",
      address: [
        "435 Galle Rd",
        "Colombo 03, Sri Lanka"
      ],
      phone: "(+94) 77 527 7495",
      email: "raqeeb.r@visualit.live"
    },
    social: {
      title: "Follow Us",
      platforms: [
        { name: "Facebook", icon: "Facebook", tooltip: "Follow us on Facebook", url: "#" },
        { name: "Twitter", icon: "Twitter", tooltip: "Follow us on Twitter", url: "#" },
        { name: "Instagram", icon: "Instagram", tooltip: "Follow us on Instagram", url: "https://www.instagram.com/visua.lit?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
        { name: "LinkedIn", icon: "Linkedin", tooltip: "Connect with us on LinkedIn", url: "https://www.linkedin.com/company/visualit-app/posts/?feedView=all" }
      ]
    },
    copyright: "© 2025 VisuaLit. All rights reserved."
  }
};