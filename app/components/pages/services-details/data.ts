type Stat = { value: string; label: string; icon: string };
type IconCard = { title: string; text: string; icon: string };
type Link = { label: string; href: string };

export type ServicePage = {
  hero: {
    h1?: string;
    h2?: string;
    text?: string;
    points?: string[];
    primaryBtn?: Link;
    secondaryBtn?: Link;
  };
  form: {
    title?: string;
    subtitle?: string;
    badge?: { src: string; alt: string };
    placeholders?: { name: string; email: string; phone: string; message: string };
    uploadLabel?: string;
    noFile?: string;
    ndaLabel?: string;
    submit?: string;
    sending?: string;
  };
  trusted?: { title: string; text: string };
  stats?: any[];
  about?: { title: string; paragraphs: string[]; image: string; imageAlt: string };
  whyChoose?: { title: string; text: string; image: string; imageAlt: string };
  highlights?: { title: string; text: string; items: { title: string; text: string }[] };
  process?: { title: string; text: string; steps: IconCard[] };
  techStack?: { title?: string; text?: string; items: string[] };
  techCards?: { title: string; paragraphs: string[]; cards: IconCard[] };
  services?: { title: string; text: string; appTypes?: string[]; cards: IconCard[] };
  whyUs?: { title?: string; text?: string; cards: { title: string; text: string; icon?: string }[] };
  benefits?: { title: string; text?: string; points: string[] };
  hiring?: {
    title: string;
    text: string;
    plans: { title: string; icon: string; rows: { label: string; value: string }[] }[];
  };
  industries?: { title: string; text: string };
  faq?: { title: string; text: string };
  talk?: { title: string; text: string };
};

export const IOS_APP_DEVELOPMENT: ServicePage = {
  hero: {
    h1: "Top iOS App Development Company in the USA",
    h2: "DevApp Grid a leading iPhone app development company USA",
    text: "We design, develop, and deliver high-performance iOS applications tailored to your business needs. Have an idea for an iOS app? At DevApp Grid, we have a team of expert and talented iPhone app developers who develop intuitive, robust, and user-friendly iOS apps. No matter how complex your iOS app development project is, our talented team of iOS developers has the power to execute it to perfection and deliver extraordinary iPhone apps. Hire our professional iPhone app developers and get the best iPhone app for your business.",
    points: [
      "Industry Specific Dedicated Developers",
      "Customized App with Affordable Price",
      "Provide Risk-Free trial for 1 Week",
      "Flexible engagement models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: {
      src: "/images/contact-form-logo.png",
      alt: "Same Day Response Guaranteed",
    },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Project details",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Trusted Web, Software & Mobile App Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

  stats: [
    { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
    { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
    { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
    { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
    { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
  ],

  about: {
    title: "iOS App Development Company USA",
    paragraphs: [
      "DevApp Grid is an experienced iPhone app development company with over 8 years of experience delivering innovative and scalable mobile solutions. We have built a strong presence in the USA by helping businesses, startups, and enterprises turn their app ideas into high-performing iOS applications. Our experience across diverse industries and long-term client relationships reflect our commitment to quality, innovation, and reliable app development. We have developed numerous applications for iPad, iWatch, and iPhone. DevApp Grid has a zeal for iPhone app development that makes us one of the most sought after development companies in the world.",
      "DevApp Grid is a leading name in Mobile App Development Company USA. Our iPhone App Developers are experts in their trade and provide clients with the right technology solutions in iOS application development. We are highly skilled in designing dynamic and interactive iPhone apps with highly customized features.",
    ],
    image: "/images/ios/ios-company.jpg",
    imageAlt: "iOS app development company USA",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid as iPhone App Development Partner",
    text: "We are a trusted iPhone app development company delivering scalable iOS solutions for startups, SMBs, and enterprises across the USA. Businesses across the USA trust DevApp Grid for secure, scalable, and business-focused iPhone app development.",
    image: "/images/ios/why-choose.jpg",
    imageAlt: "iPhone app development partner",
  },

  process: {
    title: "iPhone App Development Process",
    text: "DevApp Grid works with ROI-driven strategies for iPhone application development. Our goal is to deliver the best iPhone app solution tailored to your business objectives. Our experienced development team delivers scalable solutions tailored to each business requirement. Finance/ Banking Application and social networking apps are some of our products that have featured on the App store.",
    steps: [
      {
        title: "iPhone App Consultation",
        icon: "/svg/proces-icon-1.svg",
        text: "Our expert R&D team works directly with the client, interacting and getting to the core of their business objective thereby throwing light on the exact requirements.",
      },
      {
        title: "iPhone App Design",
        icon: "/svg/proces-icon-2.svg",
        text: "In this step, we create a blueprint using UI & UX design tools creating a perfect blend of latest design features to suit your app needs.",
      },
      {
        title: "iPhone App Development Process",
        icon: "/svg/proces-icon-3.svg",
        text: "Once the requirements and design are finalized, our development team begins implementation. This allows the team to get to work immediately and deliver an end product that closely aligns with the client's initial requirements.",
      },
      {
        title: "Quality Assurance",
        icon: "/svg/proces-icon-4.svg",
        text: "With the development process completed, the app gets ready to be tested by a team of expert testers and quality approvers who search for discrepancies and fix the problem to ensure that the app is ready for launch.",
      },
      {
        title: "App Store Deployment",
        icon: "/svg/proces-icon-5.svg",
        text: "Once approved, we publish your application on the Apple App Store and ensure it complies with Apple's App Review Guidelines.",
      },
      {
        title: "Maintenance Updates",
        icon: "/svg/proces-icon-6.svg",
        text: "At DevApp Grid, it is not just about iPhone app development. Our ongoing maintenance and support services keep your application secure, optimized, and compatible with the latest iOS versions.",
      },
    ],
  },

  services: {
    title: "iPhone Application Development Services From DevApp Grid",
    text: "We are a prominent mobile app development company that offers scalable, reliable, and high-performance iPhone and Android App Development Services all around the globe.",
    appTypes: [
      "Music Application Development",
      "Hotel Application Development",
      "Picture editing Application Development",
      "Automotive App Development",
      "Travel & Hospitality Application Development",
      "Media Application Development",
      "Stock market Application Development",
      "Ebook Application Development",
      "Ecommerce Application Development",
      "On-demand Application Development",
    ],
    cards: [
      {
        title: "Custom iPhone App Development",
        icon: "/images/cs-iphone-dev-icn.png",
        text: "At DevApp Grid, we understand that your business is different from the others. Keeping this in mind, our iPhone app development solutions are customized to suit a particular business only.",
      },
      {
        title: "UI/UX Design",
        icon: "/images/uiux-icn.png.webp",
        text: "Being a top iPhone app development company, we always believe in creativity and innovation. Through our unique iPhone designs, we create an intuitive experience for the users.",
      },
      {
        title: "Quality Assurance",
        icon: "/images/quality-assurance-icn.png",
        text: "At DevApp Grid, we conduct rigorous tests to ensure that all iPhone apps developed by our top iPhone app developers are without any bugs and run seamlessly.",
      },
      {
        title: "iPhone App Redesigning",
        icon: "/images/creative-icn.png",
        text: "In addition to developing iPhone apps from scratch, we also have the potential to improve and upgrade your existing iPhone app design based on the present requirements of the industry.",
      },
      {
        title: "Enterprise iPhone Apps",
        icon: "/images/android-app-porting-icn.png",
        text: "Our feature-rich enterprise iPhone apps help to empower businesses and brands. Our enterprise iPhone apps integrate seamlessly with the existing business ecosystem to deliver exceptional results.",
      },
      {
        title: "iPhone App Support",
        icon: "/images/android-app-consulting.png",
        text: "Our iPhone app support service post development reduces the app downtime and ensures that it keeps functioning smoothly with increase in availability for the users.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const androidappdevelopment: ServicePage = {
  hero: {
    h1: "Android App Development Company",
    h2: "DevApp Grid, a Professional Android App Development Company",
    text: "Our android app development services cover strategy, native Android engineering, backend integration, QA, release preparation, and maintenance. We design, build, and deliver Android apps that don't just launch; they rank. In today's mobile-first world, skipping a mobile app isn't just risky, it's a fast way to fall behind competitors who already have one. No matter where your business operates, a well-built Android app, backed by developers who actually know what they're doing, can genuinely transform how customers find and engage with you. As a leading android app development company in the USA, we bring cutting-edge technology to every Android app we build, offering full-scale Android development services to businesses and brands worldwide. Our in-house team of developers has the experience to build custom apps for anyone, from scrappy startups to established enterprises, all tailored to fit exactly what each business needs.",
    points: [
      "Experienced developers dedicated to your project",
      "Custom Android apps built around your business goals",
      "Scalable solutions designed for performance and growth",
      "Flexible engagement models to fit your project requirements",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Android App Development Company",
    text: "Awards are nice, but what really proves the work is the apps themselves, and that's exactly what backs up our reputation. Our Android app developers bring years of hands-on experience to every build, creating apps that are futuristic, stable, scalable, and fully functional from day one. We're proud of what we've accomplished, and honestly, our work says it better than we ever could as one of the top Android app development companies out there.",
  },

  stats: [
    { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
    { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
    { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
    { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
    { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
  ],

  about: {
    title: "Android App Development Company",
    paragraphs: [
      "With over 400 apps in our portfolio, built across every OS version, we've earned our place as a leading Android app development service in the USA. Our Android team knows the platform inside and out, building high-end, enhanced apps that help clients grow across all kinds of industries.",
      "Behind that track record is a dedicated, technically sharp team that's been in this space for 7 years and counting. Constant research and a close, collaborative approach with clients and the market have helped us expand our reach across the mobile app industry.",
      "From custom development to full-scale software solutions, we cover every corner of Android app development across the USA and beyond. Backed by experienced Android developers and a habit of staying ahead of market trends, our team knows how to handle complex, custom projects and build them with next-gen functionality baked right in.",
    ],
    image: "/images/android-dev-left.jpg",
    imageAlt: "Android app development company in USA",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid as Your Android App Development Services?",
    text: "Not every app development company can say they've built a reputation clients actually trust, but we have, and we've earned it one project at a time. Our Android developers stay ahead of the latest trends, building apps with rock-solid functionality across nearly every OS version out there, from the older builds to the newest updates. Our testing team takes it a step further, making sure performance holds up across different OS versions and every screen size your users might have. When it comes to Android and cross-platform app development, DevApp Grid isn't just another name on a list, it's a brand businesses come back to because the work speaks for itself.",
    image: "/images/iphd-pg-2.jpg",
    imageAlt: "Why choose DevApp Grid for Android app development",
  },

  process: {
    title: "Android App Development Process",
    text: "Every solid app starts with a solid process, and we follow the Software Development Life Cycle to make sure nothing is left to chance. It starts with requirement analysis, the foundation every good app is built on, and our team knows how to dig deep here, asking the right questions before a single design gets sketched. From there, our creative designers step in, taking your ideas out of the abstract and shaping them into something you can actually see and interact with. Next, our development team gets to work, wiring up the functionality that turns those design concepts into a fully working Android app. Finally, before anything reaches your users, our testing and QA team puts it through rigorous checks, making sure everything runs the way it should before the finished app gets submitted to the Google Play Store.",
    steps: [
      {
        title: "Requirements",
        icon: "/svg/proces-icon-1.svg",
        text: "Every project starts with a conversation, not a contract. We ask the questions most agencies skip: what problem is this app actually solving, who's it for, and what does success look like six months after launch? Budget gets discussed here too, honestly and upfront, so there are no awkward surprises later.",
      },
      {
        title: "Project Plan",
        icon: "/svg/proces-icon-2.svg",
        text: "Ideas are easy. Execution is where most projects fall apart, which is why we break yours into clear milestones with real deadlines attached to each one. You'll know exactly what's happening, when, and why, before development even begins.",
      },
      {
        title: "UI/UX Design",
        icon: "/svg/proces-icon-3.svg",
        text: "Good design gets out of the user's way. Our designers focus less on making things look impressive and more on making them feel obvious, screens that users navigate on instinct, without stopping to think about where to tap next.",
      },
      {
        title: "Development",
        icon: "/svg/proces-icon-4.svg",
        text: "This is where code starts replacing wireframes. We build in agile sprints rather than one long stretch, which means you see working progress regularly, not just a finished product months later with no visibility in between.",
      },
      {
        title: "QA & Testing",
        icon: "/svg/proces-icon-5.svg",
        text: "Bugs are expensive when users find them first. Our QA team stress-tests the app across devices, screen sizes, and Android versions, catching the kind of issues that only show up under real-world conditions, before your users ever encounter them.",
      },
      {
        title: "Support & Maintenance",
        icon: "/svg/proces-icon-6.svg",
        text: "Apps aren't static, and neither is our involvement. Android updates, user feedback, unexpected bugs, we handle it all post-launch, so your app keeps working the way it should long after opening day.",
      },
    ],
  },

  services: {
    title: "Android Application Development Services From DevApp Grid",
    text: "Every industry needs something a little different from its app, and that's exactly the gap most generic development shops can't fill. We've spent years building for pharma, finance, entertainment, retail, and everything in between, which means whatever your app needs to do, chances are we've already solved a version of that problem before. Here's where our expertise runs deep:",
    appTypes: [
      "GPS & Real-Time Tracking Apps",
      "Online Bookstore Platforms",
      "Barcode Scanner Integration",
      "Pharma & Healthcare Apps",
      "Video & Audio Streaming Apps",
      "Social Networking Platforms",
      "Music Apps",
      "Enterprise Applications",
      "In-App Purchases & Push Notifications",
      "Augmented Reality Experiences",
      "Finance & Banking Apps",
      "Location-Based Apps",
      "Calendar & Scheduling Apps",
      "City Guide & Compass Apps",
    ],
    cards: [
      {
        title: "Custom Android App Development",
        icon: "/images/cs-iphone-dev-icn.png",
        text: "Off-the-shelf apps solve generic problems. Your business isn't generic, so why should your app be? We build Android apps from the ground up, shaped around the exact way your business operates, not retrofitted from some template that was never built for you in the first place. Powerful under the hood, secure by design, and different in the ways that actually matter to your users.",
      },
      {
        title: "Android App Support & Maintenance",
        icon: "/images/letdiscuss-icon.png.webp",
        text: "Launching an app is one milestone, keeping it running smoothly is a whole different job, and that's the part most companies quietly forget about. Our team stays on around the clock, catching glitches before your users do and keeping your app running the way it's supposed to, long after opening day.",
      },
      {
        title: "Android App Porting",
        icon: "/images/android-app-porting-icn.png",
        text: "Already have an app running on another platform? We help you bring it to Android without losing what made it work in the first place. It's often the fastest way to reach a whole new segment of customers you haven't tapped into yet, and the revenue that comes with them.",
      },
      {
        title: "Android App Consulting",
        icon: "/images/android-app-consulting.png",
        text: "Sometimes the hardest part isn't building the app, it's knowing what to build in the first place. Our Android consultants sit down with you before development even starts, helping you sort through the possibilities, avoid the expensive mistakes, and land on a direction that actually makes sense for your goals. Think of it as the strategy session that saves you from rebuilding six months down the line.",
      },
      {
        title: "Android App Integration",
        icon: "/images/app-iIntegration-icn.png",
        text: "An app that can't talk to the rest of your systems is only doing half its job. We connect your Android app with the backend tools you already rely on, CRM, ERP, whatever runs your operations, so information flows where it needs to without anyone manually bridging the gap. Less friction, more efficiency.",
      },
      {
        title: "Android App Testing",
        icon: "/images/app-testing-icn.png",
        text: "We don't wait until the app is finished to start checking for problems. Our QA team is involved from the earliest stages straight through to launch, catching issues while they're still cheap and easy to fix, not after they've become a headache for your users.",
      },
    ],
  },

  benefits: {
    title: "Benefits of Choosing DevApp Grid as Your Android App Development Partner",
    points: [
      "Full visibility into your project, from the first conversation to final deployment",
      "A dedicated team of Android developers focused solely on your build",
      "Quality that doesn't cut corners, backed by features that actually work",
      "Deadlines we take seriously, not just aim for commitments",
      "Hiring models flexible enough to match your budget, not the other way around",
      "Faster turnaround without sacrificing what makes the app good",
      "Development that fits your schedule, no matter what time zone you're working from",
      "An agile process built to adapt as your project evolves",
      "Support that covers the entire journey, from concept to launch",
      "A team available 24/7, whenever you need us",
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};

const swiftappdevelopment: ServicePage = {
  hero: {
    h1: "IOS Swift Application Development Company USA",
    h2: "We Design, Build and Deliver Top Ranking Swift Apps.",
    text: "Swift isn't just a programming language, it's Apple's way of saying \"build it fast, build it right,\" and that's precisely the mindset our developers bring to every project. If you're chasing an iOS app development service that runs smoothly, feels native, and doesn't buckle under real-world usage, you're in the right place. DevApp Grid has spent years sharpening its craft in iOS app development services, and our iOS developers know Swift the way a chef knows their kitchen, precisely, confidently, and without wasted motion. The result: apps that are scalable, dependable, and genuinely built to move the needle for your business, not just fill a spot on your app store listing.",
    points: [
      "Industry-Specific, Dedicated Developers",
      "Custom Apps at Prices That Make Sense",
      "Provide A Risk-Free 1-Week Trial",
      "Flexible engagement models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "A Trusted Offshore Partner for Web, Mobile & Software Development",
    text: "Encryption isn't a feature we bolt on at the end, it's baked into everything we build from day one. As a leading software, web, and iOS app development company, we bring years of hands-on experience crafting technology solutions that look as sharp as they perform securely. Real industry expertise, paired with a plan built specifically around your growth, that's the approach behind every project we take on.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Swift App Development Services",
    paragraphs: [
      "Give our iOS developers your data, your goals, your business logic, and they'll turn it into a fully working app, no fluff, no filler, just execution built on real technical skill. That's the core of how we work: creative thinking backed by the technical depth to actually pull it off, across whatever industry your business operates in.",
      "Our Swift developers specialize in exactly that, Swift, and it shows in the quality of what they build. Every project starts with real research, not assumptions, so the code we write is written specifically for your app, not repurposed from someone else's. And distance has never been a dealbreaker for us, we work with clients overseas just as closely as we do locally, because good communication doesn't need a shared time zone to work well.",
      "At the end of the day, we're not chasing awards or accolades. We're chasing one thing: a client who looks at the finished product and knows it was worth it.",
    ],
    image: "/images/swift-development-sa.jpg",
    imageAlt: "Swift app development services",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid as Your Swift App Development Partner?",
    text: "Our iOS developers build apps with features that keep up with the latest market trends, backed by the newest technology available. We work closely with clients throughout the process, keeping communication simple and consistent so nothing gets lost along the way. Swift is a technology our team knows well, and that expertise shows in the consistent quality of every app we deliver. From the initial requirements to final deployment, our developers stay involved at every stage of your project. With Swift application development built specifically for your business, we focus on improving how your app performs and helping your business run more efficiently.",
    image: "/images/unity-engine-gd.jpg",
    imageAlt: "Why choose DevApp Grid as your Swift app development partner",
  },

  process: {
    title: "Android App Development Process",
    text: "DevApp Grid works with Android driven strategies for Android application development. Our goal is to deliver the best Android app solution tailored to your business objectives. Our experienced development team delivers scalable solutions tailored to each business requirement. Finance, Banking, Application and social networking apps are some of our products that have featured on the app store.",
    steps: [
      {
        title: "iPhone App Consultation",
        icon: '/svg/proces-icon-1.svg',
        text: "Our expert R&D team works directly with the client, interacting and getting to the core of their business objective thereby throwing light on the exact requirements.",
      },
      {
        title: "iPhone App Design",
        icon: '/svg/proces-icon-2.svg',
        text: "In this step, we create a blueprint using UI & UX design tools creating a perfect blend of latest design features to suit your app needs.",
      },
      {
        title: "iPhone App Development Process",
        icon: '/svg/proces-icon-3.svg',
        text: "Once the requirements and design are finalized, our development team begins implementation. This allows the team to get to work immediately and deliver an end product that closely aligns with the client's initial requirements.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "With the development process completed, the app gets ready to be tested by a team of expert testers and quality approvers who search for discrepancies and fix the problem to ensure that the app is ready for launch.",
      },
      {
        title: "App Store Deployment",
        icon: '/svg/proces-icon-5.svg',
        text: "Once approved, we publish your application on the Apple App Store and ensure it complies with Apple's App Review Guidelines.",
      },
      {
        title: "Maintenance Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "At DevApp, it is not just about iPhone app development. Our ongoing maintenance and support services keep your application secure, optimized, and compatible with the latest iOS versions.",
      },
    ],
  },

  services: {
    title: "Swift Application Development Services From DevApp Grid",
    text: "Ask ten developers what makes a great iOS app, and you'll get ten different answers. Ours is simple: an app has to work flawlessly, look effortless, and grow with the business it was built for. That philosophy runs through everything our Swift team builds.",
    appTypes: [
      "Music Application Development",
      "Hotel Application Development",
      "Picture editing Application Development",
      "Automotive App Development",
      "Travel & Hospitality Application Development",
      "Media Application Development",
      "Stock market Application Development",
      "Ebook Application Development",
      "Ecommerce Application Development",
      "On-demand Application Development",
    ],
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Picture two apps with identical features. One feels clunky, the other feels natural. Users pick the second one every time, and that's not luck, it's design done right. We build interfaces people actually enjoy tapping through, not just ones that technically function.",
      },
      {
        title: "App Integration",
        icon: '/images/app-iIntegration-icn.png',
        text: "Nobody wants to jump between five different apps to finish one task. We wire your app to connect with the services it depends on, so everything your users need lives in one place, without the constant app-switching.",
      },
      {
        title: "App Testing",
        icon: '/images/app-testing-icn.png',
        text: "We'd rather find a bug ourselves than have a user find it for us. Every app goes through our QA process multiple times before it ever reaches the App Store, catching problems while they're still cheap and easy to fix.",
      },
      {
        title: "Development Services",
        icon: '/images/android-app-porting-icn.png',
        text: "A finished app rarely stands alone. It needs to talk to other tools, run smoothly on smartwatches and wearables, and evolve as your business does. Our team handles all of it, treating each build as something ongoing, not something we hand off and walk away from.",
      },
      {
        title: "Support & Maintenance",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "The real test of a development partner isn't the launch, it's what happens six months later when something breaks or needs updating. We stay involved long after deployment, because a client relationship that ends at launch was never really a partnership to begin with.",
      },
      {
        title: "App Upgrade",
        icon: '/images/app-upgrade-icn.png',
        text: "Platforms change, user expectations shift, and apps that stand still eventually fall behind. We keep your app updated and current, so it never becomes the thing your competitors point to as outdated.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const kotlinappdevelopment: ServicePage = {
  hero: {
    h1: "Kotlin App Development",
    h2: "Build Modern Android Apps With Kotlin Expertise",
    text: "Looking for a Kotlin app development company that can turn your product idea into a reliable Android application? DevApp Grid provides custom Kotlin app development services for startups, growing businesses, and established companies across the US. Our Kotlin developers build Android applications from the ground up, combining clean architecture, intuitive interfaces, secure functionality, and scalable technology. From a new product launch to improving an existing Android application, we focus on creating software that is built for real users and long-term growth. Kotlin is officially supported by Google for Android development and is designed to work seamlessly with the Android ecosystem, making it a strong choice for modern native applications.",
    points: [
      "Dedicated Kotlin Development Experts",
      "Custom Android Apps at Competitive Rates",
      "Provide Risk-Free 1-Week Trial",
      "Flexible Engagement Models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Web, Mobile & Software Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "DevApp Grid Kotlin App Development Services",
    paragraphs: [
      "At DevApp Grid, we help US businesses turn Android app ideas into reliable, scalable products with custom Kotlin app development. Our experienced Kotlin developers build applications from the ground up with a focus on clean functionality, intuitive user experiences, strong performance, and future-ready architecture. Whether you are launching a new application or upgrading an existing one, we tailor the development process around your product goals, users, and market requirements.",
      "We go beyond delivering development services by working as a long-term technology partner for businesses looking to strengthen their digital presence. From initial planning and feature development to optimization and ongoing improvements, our team focuses on creating Kotlin applications that are practical, engaging, and built to support business growth. Ready to turn your Android app idea into reality?",
    ],
    image: "/images/kotin-right.jpg",
    imageAlt: "DevApp Grid offering exceptional Kotlin app development services",
  },

  process: {
    title: "Our Kotlin App Design and Development Approach",
    text: "A successful Android app starts with a well-defined development strategy. At DevApp Grid, we follow a structured Kotlin app development process that moves your idea from initial requirements to a thoughtfully designed product. Each stage helps us align the application with your business goals, technical needs, and user expectations.",
    steps: [
      {
        title: "Requirement Discovery",
        icon: '/svg/proces-icon-1.svg',
        text: "Every app has its own purpose, audience, and functionality. We begin by understanding your business model, target users, core features, and project objectives. These insights give our Kotlin developers a clear foundation for planning the right application.",
      },
      {
        title: "Technical Analysis",
        icon: '/svg/proces-icon-2.svg',
        text: "Before development begins, our team evaluates the requirements, technical considerations, integrations, and overall project feasibility. We then define an appropriate development strategy and architecture to create a stable and maintainable Android application.",
      },
      {
        title: "UI/UX Design",
        icon: '/svg/proces-icon-3.svg',
        text: "An effective app should feel as intuitive as it looks. Our UI/UX designers create user flows, interfaces, and interactive experiences tailored to your audience. The designs are developed with Android usability and responsive experiences in mind, providing a clear foundation for Kotlin-based implementation.",
      },
      {
        title: "Development & Coding",
        icon: '/svg/proces-icon-4.svg',
        text: "This is where the approved designs and technical plan become a working Android application. Our Kotlin developers write structured, maintainable code and integrate the required features, APIs, databases, and third-party services to create an application that performs reliably as it grows.",
      },
      {
        title: "Testing & Quality Assurance",
        icon: '/svg/proces-icon-5.svg',
        text: "Before your app reaches users, it goes through thorough quality checks. Our QA team evaluates functionality, usability, performance, compatibility, and potential issues across relevant devices and environments. Testing throughout development helps identify problems early and ensures the application is ready for release.",
      },
      {
        title: "Deployment & Handover",
        icon: '/svg/proces-icon-6.svg',
        text: "Once the application has passed the required quality checks, we prepare it for release and deployment. We support the final launch process and provide the agreed project deliverables, including the source code and applicable ownership rights, so you retain control of your product after completion. Android applications can be prepared for distribution through the Google Play ecosystem using Android App Bundles and the appropriate release process.",
      },
    ],
  },

  services: {
    title: "Kotlin App Development Services",
    text: "Your Android product may need to be built from scratch, modernized, connected to an existing ecosystem, or supported long after launch. Our Kotlin app development services cover the full product journey, giving US businesses access to focused development expertise without forcing every project into the same technical model.",
    appTypes: [
      "Music Application Development",
      "Hotel Application Development",
      "Picture editing Application Development",
      "Automotive App Development",
      "Travel & Hospitality Application Development",
      "Media Application Development",
      "Stock market Application Development",
      "Ebook Application Development",
      "Ecommerce Application Development",
      "On-demand Application Development",
    ],
    cards: [
      {
        title: "Custom Kotlin App Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "We develop custom Android applications in Kotlin around your workflows, users, features, and growth plans. From MVPs to full-scale products, we turn defined requirements into purpose-built mobile experiences.",
      },
      {
        title: "Kotlin App Migration",
        icon: '/images/android-app-porting-icn.png',
        text: "Have an existing Android application built with Java or another technology? We can assess the current codebase and plan a structured migration to Kotlin, helping modernize the application while protecting its existing functionality and reducing unnecessary disruption.",
      },
      {
        title: "Kotlin Integration Services",
        icon: '/images/app-iIntegration-icn.png',
        text: "Modern applications rarely operate alone. We connect Kotlin applications with APIs, cloud platforms, databases, backend systems, payment services, authentication tools, and other third-party technologies to create a more connected product ecosystem.",
      },
      {
        title: "Kotlin App Maintenance & Support",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "An app needs attention after launch, too. Our Kotlin maintenance services cover bug resolution, performance improvements, feature enhancements, updates, and ongoing technical support to help keep your Android application stable as requirements and user expectations evolve.",
      },
      {
        title: "Kotlin App Strategy & Consulting",
        icon: '/images/android-app-consulting.png',
        text: "Not sure which architecture, features, or development approach fits your product? Our Kotlin consultants evaluate your idea, technical requirements, and business objectives to help shape a practical development roadmap so you can invest in the right functionality from the start.",
      },
      {
        title: "Kotlin Multiplatform Development",
        icon: '/images/android-app-consulting.png',
        text: "When your product needs both Android and iOS, Kotlin Multiplatform can allow teams to share selected business logic or other common code while retaining platform-specific capabilities where they matter. We help determine what should be shared and what should remain native based on your product requirements.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const ipadappdevelopment: ServicePage = {
  hero: {
    h1: "iPad App Development",
    h2: "Build an iPad Experience That Does More With Every Inch of the Screen",
    text: "An iPad app should be more than an enlarged version of a mobile application. At DevApp Grid, we provide custom iPad app development services for US businesses that want to turn the iPad’s larger display, multitasking capabilities, touch interactions, and Apple Pencil support into meaningful product experiences. Our developers use technologies such as Swift, SwiftUI, UIKit, and iPadOS to create applications that are responsive, intuitive, and aligned with Apple’s platform standards. Whether you’re building a customer-facing product, an enterprise application, or extending an existing iOS app to iPad, we tailor the experience to how people actually use the device. From interface design and native development to testing and App Store deployment, our team can support your project through the complete development lifecycle.",
    points: [
      "Dedicated iPad App Developers",
      "Custom iPad App Development",
      "Provide Risk-Free 1-Week Trial",
      "Flexible engagement models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Web, Mobile & Software Development Company",
    text: "DevApp Grid helps businesses turn ideas into secure, scalable digital products through web, mobile, and software development services. Our experienced teams combine technical expertise with strategic planning to build solutions aligned with your business goals.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "iPad Application Development",
    paragraphs: [
      "An iPad can do far more than replicate a smartphone experience. We build custom iPad applications that take advantage of the platform’s larger display, multi-window workflows, touch interactions, and Apple Pencil capabilities to make complex tasks feel simpler and more productive. Using Swift, SwiftUI, and UIKit, we create native iPadOS experiences that are responsive, intuitive, and designed around the way your customers or teams actually work.",
      "Whether you need an iPad solution for business operations, education, retail, healthcare, field services, or customer engagement, we shape the product around its real-world use case, not simply resize an existing mobile app. From interface architecture and development to testing and App Store delivery, our team helps transform your concept into an iPad experience that is practical today and ready to evolve tomorrow.",
    ],
    image: "/images/ipad-development-ipd.jpg",
    imageAlt: "iPad application development",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid as Your iPad App Development Partner",
    text: "Building for iPad requires more than adapting a mobile interface to a larger screen. At DevApp Grid, our iPad developers focus on creating experiences that make full use of the platform while staying aligned with your product goals. We keep collaboration practical and transparent through regular discussions, clear progress updates, and direct communication, so you stay involved without having to manage the development process yourself.",
    image: "/images/why-choose-us-cl.jpg",
    imageAlt: "Why choose DevApp Grid for iPad app development",
  },

  process: {
    title: "iPad App Development Process",
    text: "A well-built iPad app starts long before the first line of code. Our process connects your business objectives with thoughtful design and dependable development, creating an experience that feels purpose-built for iPad rather than adapted from another platform.",
    steps: [
      {
        title: "Discovery & Analysis",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your product idea, target users, business model, and core requirements. This helps us define the right functionality, technical direction, and priorities before development begins.",
      },
      {
        title: "Interactive UI/UX Design",
        icon: '/svg/proces-icon-2.svg',
        text: "Once the product direction is clear, our designers shape the experience around iPad’s larger display and interaction patterns. We develop intuitive user flows, responsive layouts, and interactive prototypes that make navigation clear and purposeful.",
      },
      {
        title: "Development & Integration",
        icon: '/svg/proces-icon-3.svg',
        text: "Our developers turn the approved designs into a functional iPad application, implementing core features, APIs, third-party integrations, animations, and platform-specific components. Each element is brought together to create a smooth, reliable, and cohesive experience.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "Before release, our QA team puts the application through detailed checks for functionality, performance, usability, compatibility, and potential issues. Any identified problems are addressed before the app moves toward App Store submission.",
      },
      {
        title: "App Store Launch",
        icon: '/svg/proces-icon-5.svg',
        text: "Getting an app built is only part of the journey. We prepare the application for App Store submission, helping with release requirements and launch readiness so your product can reach its intended users with fewer roadblocks.",
      },
      {
        title: "Maintenance & Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "Your app continues to evolve after launch. We provide ongoing maintenance to address bugs, improve performance, introduce enhancements, and keep the application aligned with changing user needs and platform updates.",
      },
    ],
  },

  services: {
    title: "iPad Application Development Services From DevApp Grid",
    text: "From customer-facing products to feature-rich business tools, we build iPad applications around the way your users interact with your product. Our development capabilities cover a wide range of functionality, including:",
    appTypes: [
      "Augmented Reality Experiences",
      "Location-Based Applications",
      "Real-Time Applications",
      "In-App Purchases",
      "Social Networking Features",
      "Push Notifications",
      "AdMob Integration",
      "Calendar-Based Applications",
    ],
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "On iPad, thoughtful interface design can turn a larger screen into a genuine productivity advantage. We create layouts, navigation flows, and interactive elements that make information easier to explore and actions easier to complete, whether users are browsing, creating, managing, or collaborating.",
      },
      {
        title: "App Integration",
        icon: '/images/app-iIntegration-icn.png',
        text: "Your iPad app rarely works in isolation. We connect it with the tools your business already relies on, including payment gateways, authentication systems, communication platforms, email services, APIs, and other third-party solutions to create a more connected workflow.",
      },
      {
        title: "App Testing",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Before release, we examine the application from both technical and user perspectives. Our QA team checks core functionality, device compatibility, usability, performance, and integrations to identify issues early and improve release readiness.",
      },
      {
        title: "Development Services",
        icon: '/images/android-app-porting-icn.png',
        text: "Need a new application, an additional feature, or improvements to an existing product? Our iPad development team can support the scope you actually need. We work on complete applications as well as feature enhancements, integrations, updates, and ongoing improvements, giving businesses the flexibility to develop at their own pace.",
      },
      {
        title: "Support & Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Launching your app is not the finish line. Our ongoing support covers technical issues, performance improvements, routine maintenance, and necessary adjustments, helping your application remain dependable as your business evolves.",
      },
      {
        title: "App Upgrade",
        icon: '/images/android-app-consulting.png',
        text: "As your product grows, its features and technology may need to evolve with it. We help enhance existing iPad applications with new capabilities, platform updates, performance refinements, and feature improvements without unnecessarily rebuilding the entire product.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const pwadevelopment: ServicePage = {
  hero: {
    h1: "Progressive Web App Development Company in the USA",
    h2: "Turn Your Website Into an Experience That Feels Closer to an App",
    text: "DevApp Grid builds Progressive Web Apps for US businesses that want fast, responsive, and installable digital products without relying entirely on traditional app-store distribution. Our PWA development services deliver app-like interfaces, offline capabilities, and reliable performance across modern devices.",
    points: [
      "Industry-Specific PWA Developers",
      "Risk-Free 1-Week Trial",
      "Flexible Engagement Models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Progressive Web App Development Company USA",
    text: "Some digital products need to reach customers instantly. Others need to support teams, streamline operations, or serve thousands of users without becoming difficult to manage. Our PWA development company in the USA builds progressive web applications around those real-world requirements. From commerce and SaaS products to healthcare, finance, and logistics platforms, our developers create PWA solutions that fit the way your business operates, not a generic development template.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  techStack: {
    title: "Built on the Right Technology Stack for PWA",
    text: "Technology should support the product, not dictate it. Our PWA developers select the right combination of frameworks, APIs, databases, caching strategies, and browser capabilities based on your application's purpose. Whether you're replacing an outdated web experience or creating a new digital platform, we build the technical foundation with today's requirements and tomorrow's expansion in mind.",
    items: [
      "Ionic",
      "Laravel",
      "React Native",
      "PhoneGap",
      "Flutter",
      "Angular",
      "Xamarin",
      "Apache Cordova",
      "jQuery Mobile",
    ],
  },

  about: {
    title: "A Development Team That Thinks Beyond the Build",
    paragraphs: [
      "The right developers don’t just turn requirements into code; they question what can be improved. Our PWA developers look at your product from both technical and business perspectives, helping identify smarter ways to structure features, simplify user journeys, and make better use of web capabilities.",
      "Whether you’re validating a new PWA idea, modernizing an existing platform, or adding specialized expertise to your in-house team, you can bring us in where we create the most value. You bring the challenge. We bring the people, technology, and experience to solve it.",
    ],
    image: "/images/app-idea-devapp.jpg",
    imageAlt: "PWA development team at DevApp Grid",
  },

  services: {
    title: "PWA Development Services We Offer",
    text: "A great PWA should make the next action feel obvious. Whether you're launching a new digital product or rethinking an existing one, our PWA development services help turn business requirements into web experiences people can actually use, return to, and rely on.",
    cards: [
      {
        title: "Custom PWA Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "From e-commerce and booking platforms to customer portals and SaaS products, our PWA developers create solutions around your workflows, features, and audience without forcing your product into a cookie-cutter structure.",
      },
      {
        title: "Progressive Web Design",
        icon: '/images/android-app-consulting.png',
        text: "Make the browser feel less like a browser. Our progressive web design services focus on creating interfaces that feel natural across phones, tablets, and desktops. We balance visual appeal with practical interaction, ensuring typography, motion, navigation, and layouts work together without adding unnecessary weight to the experience.",
      },
      {
        title: "PWA Consulting",
        icon: '/images/android-app-consulting.png',
        text: "Not every business needs a PWA, and that\u2019s exactly what we help you determine. Our PWA consultants assess your existing platform, technical setup, audience, and business objectives to identify whether a progressive web app makes sense for your product. You get a practical roadmap based on your situation, not a technology-first sales pitch.",
      },
      {
        title: "PWA Migration",
        icon: '/images/android-app-porting-icn.png',
        text: "Turn an aging digital product into something built for today. We help businesses move from conventional websites or mobile applications to a PWA without throwing away valuable work. Our team reviews the existing code, features, integrations, and data, then creates a migration path that prioritizes what should stay, what needs reworking, and where the new experience can do more.",
      },
      {
        title: "Progressive App Shell Architecture",
        icon: '/images/app-iIntegration-icn.png',
        text: "The app shell model is what makes PWAs feel instant. We design and implement a robust app shell architecture that loads your core UI immediately, even on slow or unreliable networks, and then fills in the dynamic content around it. This approach dramatically improves perceived performance and keeps users engaged instead of staring at a loading screen.",
      },
      {
        title: "PWA Testing & Quality Assurance",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "We put your PWA through real-world checks across browsers and devices, examining everything from core functionality and navigation to offline behavior and performance. The goal is simple: catch the problems your users shouldn\u2019t have to find.",
      },
      {
        title: "PWA Performance Optimization",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Every second matters when a customer is waiting. Our developers identify the technical bottlenecks slowing down your PWA and improve areas such as asset delivery, caching, rendering, and application loading. We use performance audits and Lighthouse insights to uncover opportunities for a faster, smoother experience across real-world devices and network conditions.",
      },
      {
        title: "PWA Support & Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Launch day is where the next chapter begins. Our support team helps keep your PWA dependable as browsers, operating systems, integrations, and business requirements evolve. From troubleshooting and security updates to compatibility improvements and ongoing enhancements, we keep the application ready for what comes next.",
      },
      {
        title: "AI Solutions for PWA",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Make your web application respond with more intelligence. Our developers bring AI into PWAs for use cases such as smarter search, personalized recommendations, automated content, virtual assistance, and predictive functionality. We select AI approaches according to the actual use case, keeping the experience useful without turning your application into an unnecessarily complex system.",
      },
      {
        title: "PWA Integration Services",
        icon: '/images/app-iIntegration-icn.png',
        text: "A PWA does not exist in standalone mode; it needs to work with your CRM, ERP, payment gateway, analytics platform, and other business tools. Our PWA integration service connects your progressive web app to the systems and APIs that power your operations. We have integrated PWAs with Salesforce, HubSpot, Stripe, Shopify, SAP, and many other enterprise platforms.",
      },
    ],
    appTypes: []
  },

  whyUs: {
    title: "Why US Businesses Choose DevApp Grid for PWA Development",
    text: "Choosing a PWA development partner is about more than finding people who can code. You need a team that can protect your idea, make sound technical decisions, work within your business environment, and deliver a product you can confidently put in front of customers. That’s where DevApp Grid brings value.",
    cards: [
      {
        title: "Your Idea Stays Yours",
        icon: '/images/data-protection-icn.png',
        text: "Your product concept, business information, and technical details deserve careful handling. We can work under non-disclosure agreements and follow appropriate practices for protecting confidential project information throughout the engagement.",
      },
      {
        title: "No Black Box Development",
        icon: '/images/custom-dp-icn.png',
        text: "You shouldn't need a technical background to know what's happening with your project. Our communication structure keeps you informed about progress, upcoming work, decisions, and potential roadblocks through channels that fit your team.",
      },
      {
        title: "Milestones You Can Measure",
        icon: '/images/easy-commution-icn.png',

        text: "A realistic delivery plan gives everyone a common target. We break development into defined milestones and track progress against them, helping you see what's completed, what's next, and where priorities may need adjustment.",
      },
      {
        title: "Pricing Without Guesswork",
        icon: '/images/dedicated-teams.png',
        text: "Your technology investment should be understandable before development begins. We provide pricing based on your selected engagement model and project requirements, with changes to scope discussed before they become additional work.",
      },
      {
        title: "Agile Development Methodology",
        icon: '/images/on-time-icn.png',
        text: "Your PWA shouldn't be locked into decisions made months ago. With an Agile development approach, work is delivered in manageable stages, giving you opportunities to review functionality, refine priorities, and make informed decisions as the product takes shape.",
      },
      {
        title: "Expertise Where You Need It",
        icon: '/images/quality-first-icn.png',
        text: "Need a complete PWA development team or specialized developers to strengthen your existing resources? We can provide the right combination of frontend, backend, UI/UX, QA, and project expertise based on your project scope.",
      },
      {
        title: "Quality Starts Before Launch",
        icon: '/images/cost-effective-icn.png',
        text: "We don't leave quality checks until the final week. Testing is incorporated throughout development, covering functionality, browser compatibility, responsive behavior, integrations, and other areas that can affect the experience once your PWA goes live.",
      },
      {
        title: "Support After the Launch",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "A live PWA will encounter new requirements, browser changes, performance needs, and feature opportunities over time. Our PWA maintenance and support services help you address those changes and continue improving the product after its initial release.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const reactnativedevelopment: ServicePage = {
  hero: {
    h1: "React Native App Development Company USA",
    h2: "Build a Cross-Platform Mobile App That Works Seamlessly on iOS and Android",
    text: "Thinking of making META and Microsoft-like apps, but don't know how to start? No worries. Among all top React Native app development companies, DevApp Grid stands as a prominent player in the USA. We specialise in delivering cost-effective React Native app development services that help businesses create feature-rich cross-platform apps. Our expertise ensures that apps are built according to your unique requirements, budget, and timeline, empowering your business to thrive in today's competitive digital environment. Our certified React Native app development team is committed to providing unique cross-platform apps with flawless and rich user experience throughout all digital platforms. Whether you're looking to develop an app from scratch or enhance an existing one, our in-person support in the US can help you connect with the right people, learn the ropes, and access the resources you need.",
    points: [
      "Experienced developers dedicated to your project",
      "Custom React Native apps built around your business goals",
      "Scalable solutions designed for performance and growth",
      "Flexible engagement models to fit your project requirements",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Trusted Web, Software & Mobile App Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Hire React Native App Developers",
    paragraphs: [
      "Bring your mobile product to market with a React Native development team in the USA that understands both technology and business objectives. At DevApp Grid, we build custom iOS and Android applications focused on performance, usability, and long-term scalability.",
      "Whether you're launching a new app, modernizing an existing product, or expanding its capabilities, our developers create solutions around your specific requirements rather than forcing your business into a standard template.",
      "With experience in React Native app development, we help streamline development across platforms while maintaining a consistent user experience. From initial development through optimization, updates, and ongoing support, our team stays involved to keep your application reliable as your users and business grow.",
    ],
    image: "/images/react-dev-right.jpg",
    imageAlt: "Hire React Native app developers in the USA",
  },

  whyChoose: {
    title: "Why Choose Us for Your React Native App Development?",
    text: "Choosing the right development partner can make the difference between an app that simply works and one that delivers lasting business value. At DevApp Grid, we bring together React Native expertise, native mobile knowledge, modern engineering practices, and US-based project collaboration to build applications that are ready for real-world demands. Our developers work across React Native, JSX, Redux, Swift, Objective-C, REST APIs, Firebase, third-party integrations, and mobile databases, allowing us to handle everything from core app functionality to complex backend connections and device capabilities. We also work with technologies such as BLE and iBeacon when your product requires connected-device experiences. Beyond development, our PMP-certified project managers keep communication, timelines, deliverables, and priorities organized throughout the engagement. Using modern collaboration and version-control tools, we maintain a structured workflow from discovery and design through QA, deployment, and documentation. With our US-based team, you can collaborate more closely, discuss requirements directly, and choose the engagement model that fits your project, whether you need a dedicated React Native developer or a complete development team. The result? A React Native application built around your goals, engineered for performance, and prepared to evolve with your business.",
    image: "", // image ka path yahan daal dein (jaise "/images/react-dev-left.jpg"), khaali ho to sirf text dikhega
    imageAlt: "Why choose DevApp Grid for React Native app development",
  },

  process: {
    title: "Our React Native App Development Process",
    text: "At DevApp Grid, we combine product strategy, thoughtful design, and modern React Native engineering to turn your app idea into a scalable digital product. Our process keeps every stage aligned with your business goals and user expectations:",
    steps: [
      {
        title: "Discovery & Requirements",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business model, target users, product goals, and essential functionality. This helps us define the right scope, user journeys, and technical roadmap before development begins.",
      },
      {
        title: "UI/UX Design & Prototyping",
        icon: '/svg/proces-icon-2.svg',
        text: "Our UI/UX designers transform your requirements into intuitive interfaces and interactive prototypes. We focus on familiar navigation, responsive layouts, and polished experiences that align with modern US user expectations.",
      },
      {
        title: "React Native Development",
        icon: '/svg/proces-icon-3.svg',
        text: "Our React Native developers turn the approved designs into a fully functional application using modern development practices and technologies. We focus on clean architecture, strong security, responsive performance, and a scalable foundation that can support your product as it grows.",
      },
      {
        title: "Testing & Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "Before launch, our QA team puts your React Native app through detailed functional, usability, compatibility, and performance testing. We identify and resolve issues across supported devices and platforms to deliver a stable, polished experience.",
      },
      {
        title: "Deployment",
        icon: '/svg/proces-icon-5.svg',
        text: "Once your app meets our quality standards, we handle the deployment process and prepare it for release on the Apple App Store and Google Play Store, helping you move from development to market smoothly.",
      },
      {
        title: "Maintenance & Support",
        icon: '/svg/proces-icon-6.svg',
        text: "Our partnership continues after launch with ongoing technical support, bug resolution, performance improvements, platform updates, and feature enhancements to keep your React Native application reliable and up to date.",
      },
    ],
  },

  services: {
    title: "Our Top-Tier React Native Development Services in the USA",
    text: "At DevApp Grid, we use the flexibility of React Native to create high-performance mobile applications for businesses looking to deliver consistent experiences across iOS and Android. Our approach combines modern development practices, intuitive UI/UX, and scalable architecture to turn your product idea into a reliable mobile solution.",
    cards: [
      {
        title: "React Native App Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Build a mobile product that performs consistently across platforms. Our React Native app development services cover the complete product lifecycle from architecture and feature development to integrations, optimization, and testing. Whether you're launching a new application or upgrading an existing one, we tailor the solution to your business requirements and create a foundation that can scale with your users.",
      },
      {
        title: "React Native Consulting",
        icon: '/images/android-app-consulting.png',
        text: "Not every business needs the same mobile architecture. Our React Native consultants evaluate your product idea, technical requirements, target users, and growth plans to determine where React Native fits best. We help you choose the right development strategy, identify potential challenges early, and create a practical roadmap for your mobile product.",
      },
      {
        title: "React Native App Migration",
        icon: '/images/android-app-porting-icn.png',
        text: "Ready to modernize your existing mobile application? Our team manages the migration from planning and architecture to data handling and final deployment. We carefully preserve essential functionality, minimize downtime, and improve the application's flexibility and performance throughout the transition.",
      },
      {
        title: "React Native UI/UX Design",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "We design React Native interfaces around how your users actually navigate, explore, and interact with your app. Our UI/UX specialists focus on intuitive journeys, clear layouts, responsive interactions, and brand consistency to create experiences that feel effortless on both iOS and Android.",
      },
      {
        title: "React Native Support & Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Your app needs to stay fast, compatible, and dependable as technology evolves. Our support team handles bug resolution, performance optimization, version updates, compatibility improvements, and ongoing enhancements to keep your React Native application running smoothly and ready for what's next.",
      },
      {
        title: "Server-Side API Development for React Native",
        icon: '/images/app-iIntegration-icn.png',
        text: "A great React Native experience needs a reliable backend. We design and develop custom server-side APIs that connect your mobile application with databases, business systems, and third-party services. The result is a secure, responsive, and dependable data flow that keeps your app performing smoothly as usage grows.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With Us",
    text: "Choosing the right development partner means having a team that respects your timeline, budget, and long-term goals. At DevApp Grid, we combine efficient execution with dependable support to make the development journey straightforward from start to finish.",
    cards: [
      {
        title: "Clear Communication",
        text: "You stay informed without having to chase updates. We maintain open communication around progress, priorities, timelines, and project decisions.",
        icon:"/images/transparency-Integrity-icn.png",
      },
      {
        title: "Efficient Development",
        text: "Our experienced team follows a focused development process that helps accelerate delivery while maintaining the quality, usability, and performance your product requires.",
        icon:"/images/bqd-icn.png.webp",
      },
      {
        title: "Long-Term Support",
        text: "Our relationship doesn't end at launch. We provide ongoing maintenance, troubleshooting, optimization, and updates to keep your application performing reliably.",
        icon:"/images/in-house-team.png",
      },
      {
        title: "Predictable Investment",
        text: "Choose a pricing model that works for your project, including fixed-cost engagement options. We define the scope and expectations upfront to minimize unexpected expenses.",
        icon:"/images/fixbg-icn-em.png",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const flutterappdevelopment: ServicePage = {
  hero: {
    h1: "Flutter App Development Company USA",
    h2: "Build a Cross-Platform Mobile App That Works Seamlessly on iOS and Android",
    text: "From startups launching their first mobile product to established companies modernizing their digital operations, we create feature-rich, scalable Flutter applications tailored to specific business requirements. Our team combines strong technical expertise with product-focused thinking to deliver apps that are built for today's users and ready for tomorrow's growth.",
    points: [
      "Hire Dedicated Flutter Developers",
      "Custom Apps Without Unnecessary Overhead",
      "Provide 1-Week Risk-Free Trial",
      "Flexible engagement models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Web, Mobile & Software Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "DevApp Grid for Flutter App Development",
    paragraphs: [
      "Whether you're launching a new mobile product or looking to modernize an existing application, DevApp Grid brings together strategy, UI/UX, engineering, and scalable Flutter development to help you move from concept to market with confidence.",
      "Ready to turn your idea into a Flutter app?",
    ],
    image: "/images/flutter-app-right.jpg",
    imageAlt: "Flutter app development company USA",
  },

  process: {
    title: "Our Flutter Design & Development Approach",
    text: "At DevApp Grid, we believe quality starts before development begins. We take time to understand your product, define the right direction, and build with a clear focus on usability, performance, and business value. Our approach is intentionally structured so your Flutter app moves forward without sacrificing quality for speed.",
    steps: [
      {
        title: "Discovery & Requirements",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business model, target audience, app objectives, and functional requirements. Our team evaluates the project in detail and creates a practical Flutter development roadmap aligned with your priorities, timeline, and growth plans.",
      },
      {
        title: "UI/UX Design & Prototyping",
        icon: '/svg/proces-icon-2.svg',
        text: "Your app's interface creates the first impression, so we make every screen count. Our designers develop wireframes, user flows, and interactive prototypes to visualize the product before development begins, refining the experience around usability and your brand identity.",
      },
      {
        title: "Flutter App Development",
        icon: '/svg/proces-icon-3.svg',
        text: "Our Flutter developers bring the approved concept to life using modern development practices and a clean, maintainable codebase. We build core functionality, integrate required services, and follow established coding standards to create an application that's reliable today and ready to scale tomorrow.",
      },
      {
        title: "Testing & Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "Quality checks are built into our Flutter development lifecycle, not added at the end. Our QA specialists evaluate functionality, usability, performance, compatibility, and integrations throughout development to identify issues early and deliver a dependable application.",
      },
      {
        title: "Deployment",
        icon: '/svg/proces-icon-5.svg',
        text: "Once your application passes the required quality checks, we prepare it for production and manage the publishing process on the Google Play Store, Apple App Store, or both. We handle the release requirements so your app is ready for its audience.",
      },
      {
        title: "Post-Launch Support",
        icon: '/svg/proces-icon-6.svg',
        text: "Our work continues after your Flutter app goes live. Our support team helps address technical issues, resolve bugs, and maintain smooth performance during the agreed support period, giving you greater confidence after deployment.",
      },
    ],
  },

  services: {
    title: "Flutter App Development Services",
    text: "Bring your mobile product to market faster with a Flutter development team focused on performance, usability, and long-term growth. We engineer cross-platform applications that deliver a consistent experience across devices while giving businesses a practical foundation for future expansion. From early product concepts to polished applications, our team combines modern Flutter capabilities with thoughtful product strategy to turn ideas into market-ready digital experiences.",
    cards: [
      {
        title: "Flutter UI/UX Design",
        icon: '/images/android-app-consulting.png',
        text: "Create an interface that feels natural, looks distinctive, and keeps users moving effortlessly through your app. Our designers craft Flutter-ready experiences by combining user research, intuitive navigation, visual systems, interaction design, and information architecture. The result is a polished mobile experience that reflects your brand while making every interaction clear and purposeful.",
      },
      {
        title: "Flutter iOS App Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Deliver a polished iOS experience without maintaining separate codebases for every platform. Our Flutter developers build responsive, intuitive applications that align with Apple\u2019s usability standards while supporting the performance, functionality, and scalability your product demands. From streamlined interfaces to complex app experiences, we create iOS solutions designed to attract users and support meaningful business outcomes.",
      },
      {
        title: "Flutter App Migration",
        icon: '/images/android-app-porting-icn.png',
        text: "Move your existing mobile product to Flutter without putting your current users or business operations at risk. Our team evaluates your existing application, architecture, functionality, and dependencies before planning the migration. We then rebuild or transition the product into a modern Flutter codebase.",
      },
      {
        title: "Flutter Android App Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "Launch a powerful Android application without compromising on speed, functionality, or user experience. Our Flutter developers build feature-rich Android solutions tailored to your product requirements, integrating the functionality your business needs while maintaining responsive performance across supported devices. From MVPs to complex applications, we create Android products designed for real-world use and future growth.",
      },
      {
        title: "Custom Flutter App Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "No two businesses have the same product requirements, which is why we build Flutter applications around your specific goals rather than relying on one-size-fits-all solutions. We translate your workflows, audience needs, and technical requirements into purpose-built mobile products with the features and integrations your business actually needs. Whether you're launching a new digital product or modernizing an existing one, our custom Flutter solutions are structured to support your next stage of growth.",
      },
      {
        title: "Flutter App Support & Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Launching your Flutter app is only the beginning. We provide ongoing technical support to keep your application stable, secure, and ready for changing user expectations. From performance optimization and bug resolution to compatibility updates, feature enhancements, and routine monitoring, our maintenance services help protect your investment and keep your app performing reliably over time.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose Us for Flutter App Development?",
    text: "Choosing the right Flutter development partner can directly influence your product\u2019s quality, launch timeline, and ability to scale. We combine technical expertise with a collaborative delivery approach to help businesses turn Flutter concepts into dependable mobile products. From the first planning session through post-launch improvements, our focus stays on delivering measurable value without compromising communication or quality.",
    cards: [
      {
        title: "Predictable Project Delivery",
        icon:"/images/him-icn.png.webp",
        text: "We understand that a delayed launch can affect marketing plans, revenue opportunities, and competitive positioning. Our team works with clearly defined milestones, realistic timelines, and structured development processes to keep your Flutter project moving forward and help you reach the market when planned.",
      },
      {
        title: "Client-Centered Collaboration",
        icon:"/images/transparency-Integrity-icn.png",
        text: "Your ideas remain an important part of the development process. We work collaboratively, welcome feedback, and keep product decisions aligned with your vision rather than treating development as a one-way handoff.",
      },
      {
        title: "Clear, Open Communication",
        icon:"/images/dedicated-teams.png",
        text: "You should never have to wonder what is happening with your project. We maintain transparent communication throughout development, sharing progress, discussing technical decisions, and addressing challenges early so you always have a clear view of where your product stands.",
      },
      {
        title: "Long-Term Technical Partnership",
        text: "Our involvement doesn't have to stop after launch. We can continue supporting your application through maintenance, optimization, upgrades, and feature development as your Flutter product evolves.",
        icon:"/images/cost-effective-icn.png",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const crossplatformappdevelopment: ServicePage = {
  hero: {
    h1: "Cross-Platform Mobile App Development Company",
    h2: "Build a Cross-Platform Mobile App That Works Seamlessly on iOS and Android",
    text: "Launch your digital product across multiple platforms without multiplying development complexity. We deliver cross-platform app development services in the USA that help businesses build consistent, high-quality experiences for iOS, Android, web, and desktop from a unified development approach. Our team combines modern frameworks, product-focused engineering, and thoughtful UI/UX to create applications that feel native to each platform while maintaining a consistent brand experience. Whether you're launching a new product, modernizing an existing application, or expanding your digital reach, we develop cross-platform solutions around your business goals, audience, and growth plans. As your cross-platform development partner, we focus on creating products that are practical to build, efficient to maintain, and ready to evolve as your business grows.",
    points: [
      "One Codebase, Multiple Platforms",
      "Smarter Development Investment",
      "Performance & Protection",
      "Modern Frameworks & Tools",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Best Cross-Platform App Development Company in USA",
    text: "Partner with DevApp Grid, a reliable cross-platform app development company in the USA, to transform your product idea into a scalable and high-performing application. We combine thoughtful product strategy, modern design, and robust engineering to create mobile experiences that support real business objectives. Our expertise across multiple industries allows us to develop solutions that are attractive, functional, secure, and optimized for performance. DevApp Grid helps businesses accelerate digital transformation with technologies such as Flutter and React Native. We focus on creating maintainable applications that can grow alongside your organization while keeping development efficient and transparent. Our project teams work closely with stakeholders throughout the development lifecycle, helping ensure that every release reflects your requirements and priorities.",
  },

  about: {
    title: "Services Offered by Our Cross-Platform App Development Company",
    paragraphs: [
      "DevApp Grid is a trusted cross-platform app development company specializing in Flutter, React Native, and Xamarin to create high-performing applications for iOS and Android. We build scalable mobile solutions from a shared codebase while delivering a consistent and engaging experience across devices. By understanding your business goals, target users, and industry requirements, our team creates applications that align technology with your long-term objectives. Our modular and microservices-based approach also makes applications easier to scale, update, and maintain.",
      "From new product development to modernization and ongoing support, DevApp Grid provides end-to-end cross-platform development services. We help businesses migrate from native applications, enhance existing products, integrate third-party systems, and keep their mobile platforms secure and reliable. Our team also provides dedicated consulting and technical support across the USA to help businesses make confident technology decisions and achieve smooth application performance.",
    ],
    image: "", // image ho to path daal dein, khaali ho to text center mein aata hai
    imageAlt: "Cross-platform app development services",
  },

  whyChoose: {
    title: "Cross-Platform Mobile App Development Company",
    text: "DevApp Grid delivers feature-rich cross-platform mobile applications designed around the unique needs of modern businesses. Our experienced developers and designers combine practical product thinking with proven development frameworks to create applications that help organizations reach users across multiple platforms. We build intuitive, responsive, and performance-focused applications using technologies such as Flutter and React Native. Our approach helps businesses maintain a consistent digital experience while reducing unnecessary development complexity. When selecting the best mobile app development platform, we consider factors such as scalability, functionality, budget, performance, and long-term product goals.",
    image: "", // image ho to path daal dein
    imageAlt: "Cross-platform mobile app development company",
  },

  highlights: {
    title: "Benefits of Cross-Platform App Development",
    text: "Cross-platform development gives businesses an efficient way to build and manage applications for multiple operating systems. By using a shared development approach, organizations can improve delivery speed, simplify maintenance, and reach a broader audience.",
    items: [
      {
        title: "Cost-Efficient Development",
        text: "A shared codebase can reduce the effort required to build separate applications for iOS and Android. This can help businesses control development expenses while maintaining a high-quality mobile experience.",
      },
      {
        title: "Faster Time-to-Market",
        text: "Developing for multiple platforms from a common codebase can streamline implementation, testing, and release activities, helping businesses bring products to market more efficiently.",
      },
      {
        title: "Wider Audience Reach",
        text: "Cross-platform applications allow businesses to serve users across iOS and Android without maintaining entirely separate application projects, expanding their potential market reach.",
      },
      {
        title: "Access to a Larger Talent Pool",
        text: "Popular frameworks such as Flutter and React Native have broad developer communities, making it easier for businesses to find experienced professionals and build capable cross-platform teams.",
      },
      {
        title: "Simplified Maintenance",
        text: "Maintaining a unified codebase can simplify updates, fixes, testing, and feature enhancements across supported platforms, reducing duplication during ongoing development.",
      },
      {
        title: "Consistent UI/UX",
        text: "A shared design system and development approach help businesses deliver a familiar experience across different devices while maintaining usability and brand consistency.",
      },
      {
        title: "Easier Integration",
        text: "Cross-platform app development frameworks can connect with APIs, databases, cloud services, payment gateways, analytics tools, and other business systems to extend application functionality.",
      },
      {
        title: "Enhanced Flexibility",
        text: "Modern frameworks such as Flutter and React Native provide flexible foundations for building feature-rich applications that can evolve as your business requirements change.",
      },
    ],
  },

  techStack: {
    title: "Leading Cross-Platform Development Tools We Utilize",
    text: "DevApp Grid uses modern frameworks, development tools, and technologies to build scalable cross-platform applications that deliver dependable performance across devices.",
    items: [
      "Flutter 3.24 with Dart 3.5",
      "React Native 0.75 with TypeScript & Redux Saga",
      "Xamarin (.NET & C#)",
      "Ionic (HTML, CSS & JavaScript)",
    ],
  },

  benefits: {
    title: "Why Choose DevApp Grid as Your App Development Partner?",
    text: "DevApp Grid combines cross-platform expertise, product-focused development, and a collaborative delivery model to help businesses build dependable mobile applications. Our approach is designed around performance, scalability, usability, and long-term value.",
    points: [
      "Cross-Platform Expertise: Our developers work with modern frameworks such as Flutter and React Native to create reliable experiences across multiple operating systems.",
      "USA-Focused Collaboration: Our development process supports convenient communication, consultation, and project coordination for businesses operating in the USA.",
      "Efficient Development: A shared codebase can reduce duplicated development effort, helping businesses optimize project timelines and budgets.",
      "Built for Growth: We architect applications with future expansion in mind, allowing new features, integrations, and capabilities to be introduced as your business evolves.",
      "Transparent Delivery: From planning and design to development, testing, deployment, and support, we maintain clear communication throughout the project lifecycle.",
    ],
  },

  process: {
    title: "Cross-Platform App Development Process",
    text: "Our structured development process keeps every stage organized, transparent, and aligned with your business goals, from the initial idea through post-launch support.",
    steps: [
      {
        title: "Requirement Discovery",
        icon: '/svg/proces-icon-1.svg',
        text: "We start by understanding your product vision, business objectives, target audience, required features, technical needs, and project priorities.",
      },
      {
        title: "UI/UX Design",
        icon: '/svg/proces-icon-2.svg',
        text: "Our designers transform the requirements into user flows, wireframes, visual concepts, and interactive prototypes that can be reviewed before development begins.",
      },
      {
        title: "Development",
        icon: '/svg/proces-icon-3.svg',
        text: "After design approval, our developers build the application using the selected framework, integrating APIs, databases, business logic, and required platform capabilities.",
      },
      {
        title: "Testing",
        icon: '/svg/proces-icon-4.svg',
        text: "Our QA team tests functionality, usability, performance, security, compatibility, and responsiveness across supported devices and operating systems.",
      },
      {
        title: "Deployment",
        icon: '/svg/proces-icon-5.svg',
        text: "We prepare the application for release and assist with publishing to the Apple App Store and Google Play Store for a smooth launch.",
      },
      {
        title: "Support and Maintenance",
        icon: '/svg/proces-icon-6.svg',
        text: "After launch, our team provides ongoing monitoring, maintenance, troubleshooting, optimization, and feature enhancements as your product continues to evolve.",
      },
    ],
  },

  services: {
    title: "Best Cross-Platform Development Services Delivered by Our Experts",
    text: "DevApp Grid focuses on solving practical business challenges through thoughtful product strategy, modern engineering, and scalable cross-platform development. Our experience enables us to support projects ranging from emerging startups to complex enterprise applications.",
    cards: [
      {
        title: "Cross-Platform UI/UX Design",
        icon: '/images/android-app-consulting.png',
        text: "We design intuitive and visually engaging interfaces that make your application easy to navigate and enjoyable to use. Our responsive design approach helps maintain a consistent experience across iOS and Android devices.",
      },
      {
        title: "AI-Powered Mobile App Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "We incorporate practical AI capabilities into mobile applications to improve automation, personalization, and decision-making. Solutions can include intelligent assistants, recommendations, predictive features, and AI-driven workflows tailored to your product.",
      },
      {
        title: "Enterprise App Development",
        icon: '/images/android-app-porting-icn.png',
        text: "We build secure and scalable enterprise applications that simplify internal processes, connect business systems, and improve productivity. Each solution is designed around your organization's workflows, users, integrations, and future growth plans.",
      },
      {
        title: "Cross-Platform App Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our developers create high-performance applications using established cross-platform frameworks such as Flutter and React Native. We focus on responsive performance, scalable architecture, and a consistent experience across supported devices.",
      },
      {
        title: "Cross-Platform API Integration",
        icon: '/images/app-iIntegration-icn.png',
        text: "We connect your mobile application with internal platforms and third-party services through reliable API integrations. From payment systems and authentication to analytics, social features, and data synchronization, we help your app work seamlessly within your technology ecosystem.",
      },
      {
        title: "Cross-Platform Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Our support team keeps your application secure, stable, compatible, and up to date. We handle bug fixes, performance improvements, platform updates, monitoring, and feature enhancements as your product requirements evolve.",
      },
    ],
  },

  whyUs: {
    title: "Reasons to Hire Our Cross-Platform App Developers in USA",
    text: "Businesses choose DevApp Grid for our focus on quality engineering, practical solutions, clear communication, and long-term application support. We build partnerships around your goals rather than taking a one-size-fits-all approach.",
    cards: [
      {
        title: "Expertise Across Platforms",
        icon:"/images/happy-client-cin.png.webp",
        text: "Our developers understand the requirements of both iOS and Android and use modern cross-platform technologies to create reliable, responsive, and consistent mobile experiences from a unified development foundation.",
      },
      {
        title: "Cost-Effective Solutions",
        icon:"/images/dedicated-teams.png",
        text: "Our shared-codebase approach can reduce duplicated development work while maintaining a strong user experience across supported platforms, helping businesses make better use of their development budget.",
      },
      {
        title: "Flexible Development Methodologies",
        icon:"/images/cost-effective-icn.png",
        text: "We adapt our delivery model to the needs of each project, using Agile, hybrid, or Waterfall methodologies where appropriate. This helps teams maintain visibility, manage priorities, and respond effectively to changing requirements.",
      },
      {
        title: "Dedicated Development Team",
        icon:"/images/transparency-Integrity-icn.png",
        text: "Our developers, designers, QA specialists, and project managers collaborate closely with your team to understand requirements and deliver a solution tailored to your product, users, and business objectives.",
      },
      {
        title: "Proven Delivery Approach",
        icon:"/images/cost-effective-icn.png",
        text: "We combine structured planning, iterative development, quality assurance, and continuous communication to help projects stay aligned with business expectations and delivery milestones.",
      },
      {
        title: "End-to-End Development Services",
        icon:"/images/cost-effective-icn.png",
        text: "From product discovery and UI/UX design to development, testing, deployment, and ongoing maintenance, DevApp Grid provides the capabilities needed to support your application throughout its lifecycle.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const mvpappdevelopment: ServicePage = {
  hero: {
    h1: "MVP App Development Company",
    h2: "Have an Idea Worth Testing?",
    text: "We turn it into a focused MVP that gets in front of real users faster without wasting time or budget on features you don't need yet. Our MVP app development services help startups, SaaS companies, and growing businesses validate ideas, gather real feedback, and build a strong foundation for the next stage. We focus on the features that prove your concept, not a bloated first release.",
    points: [
      "Launch in 6–8 Weeks",
      "Focused MVP Scope",
      "100% NDA & IP Protection",
      "US-Based Team",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "An MVP App Development Company USA Businesses Trust",
    text: "We are a certified software development company delivering enterprise solutions across 15+ industries and 23+ countries. From mid-market US companies to fast-growing startups, we bring the expertise and process discipline to deliver MVP app development that actually gets used.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Work With Dedicated, Industry-Specific MVP App Developers",
    paragraphs: [
      "Your MVP deserves a team that understands your industry, not one learning the basics while building your product. DevApp Grid brings experienced MVP developers who have worked with startups, growing companies, and enterprise teams across the USA to turn ambitious ideas into focused, launch-ready products.",
      "We know how to strike the right balance between investor appeal and development practicality, building enough to prove your concept without loading your MVP with unnecessary features. From discovery and product scoping to design, development, demos, and launch, you work with a dedicated team that keeps communication clear and progress visible.",
      "And our partnership doesn't stop when your MVP goes live. As users come on board and your product evolves, we help you refine features, support integrations, improve performance, and prepare for the next stage of growth.",
    ],
    image: "", // image ho to path daal dein, khaali ho to text center mein aata hai
    imageAlt: "Dedicated MVP app developers",
  },

  whyChoose: {
    title: "Why Choose Our MVP App Development Services?",
    text: "Your first product doesn't need every feature; it needs the right ones. We help you test your idea with a focused MVP, learn from real users, and make confident product decisions before committing to a larger investment. From startups and SMBs to established businesses across the USA, our MVP team turns product concepts into lean, purposeful applications built around the core user journey. You stay involved throughout the process while we handle the strategy, design, development, and launch. Whether you're planning a mobile MVP, web MVP, or hybrid product, we shape the build around your vision, audience, and timelines so you can launch smarter, learn faster, and scale with purpose.",
    image: "/images/app-idea-devapp.jpg",
    imageAlt: "MVP app development services",
  },

  techStack: {
    title: "Technologies We Use to Build MVPs",
    text: "The right tech stack should support your product, not dictate it. We select technologies based on your MVP's functionality, target platforms, performance needs, and growth plans, giving your first release a solid foundation without unnecessary complexity.",
    items: [
      "React Native",
      "Flutter",
      "React.js",
      "Next.js",
      "Node.js",
      "Angular",
      "AWS",
      "Microsoft Azure",
      "OpenAI",
      "Generative AI",
    ],
  },

  services: {
    title: "Custom MVP App Development Services We Offer",
    text: "At DevApp Grid, we help startups and growing companies across the USA turn promising concepts into focused, market-ready MVPs. From web platforms to mobile products, we build only what you need to test, learn, and move forward with confidence.",
    cards: [
      {
        title: "Web Application MVP",
        icon: '/images/mad-icn.png.webp',
        text: "We develop responsive web MVPs for platforms such as customer portals, business tools, dashboards, and online services. The focus stays on your primary user journey, giving you a functional product that can reach early users quickly, collect valuable feedback, and prove your concept without unnecessary development.",
      },
      {
        title: "AI-Powered MVP Development",
        icon: '/images/custom-app-icn.png',
        text: "AI can make an MVP smarter, but it shouldn't make it unnecessarily complicated. We help identify practical opportunities for AI, such as automation, personalized recommendations, intelligent search, or predictive insights, and integrate only the capabilities that improve the actual user experience.",
      },
      {
        title: "SaaS MVP Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "A SaaS MVP needs a strong foundation from the start. We develop streamlined onboarding, user authentication, core workflows, subscription-ready functionality, and scalable architecture so your product can support early customers today and grow with your business tomorrow.",
      },
      {
        title: "Marketplace MVP Development",
        icon: '/images/android-app-porting-icn.png',
        text: "We build focused marketplace MVPs around the interaction that matters most: connecting buyers and sellers, showcasing listings, managing requests, and enabling transactions. Whether you're launching a product marketplace, service platform, or niche exchange, we prioritize the core functionality needed to test demand and prove your business model.",
      },
      {
        title: "Mobile App MVP iOS & Android",
        icon: '/images/svg/ios-os-icn.svg',
        text: "We create streamlined MVPs for iOS and Android that focus on the functionality your audience needs most. From intuitive interfaces and essential features to testing and app store readiness, we build a practical first release designed to help you validate your idea and prepare for what's next.",
      },
      {
        title: "Cross-Platform MVP Development",
        icon: '/images/svg/NativeAndroid.svg',
        text: "Need to reach both iOS and Android users without doubling your development effort? We use frameworks such as Flutter and React Native to create cross-platform MVPs from a unified codebase, helping you launch efficiently while maintaining a consistent experience across devices.",
      },
      {
        title: "MVP-to-Product Development",
        icon: '/images/svg/fluter-icn-tab.svg',
        text: "An MVP is only the beginning. Once your concept gains traction, we help transform the validated product into a more complete solution by prioritizing new features, improving architecture, strengthening performance, and creating a roadmap for sustainable growth.",
      },
      {
        title: "MVP Consulting & Strategy",
        icon: '/images/svg/net.svg',
        text: "Our MVP strategy goes beyond launch. We help define the right feature scope, assess user feedback, identify friction points, and determine what should come next. With a focus on usability, performance, and measurable outcomes, we help you turn early market signals into smarter product decisions and a stronger roadmap.",
      },
    ],
  },

  whyUs: {
    title: "Why US Businesses Choose DevApp Grid for MVP App Development",
    text: "Launching an MVP takes more than fast development. You need a partner who can protect your idea, make smart technology decisions, stay aligned with your goals, and help you learn from the market after launch. DevApp Grid brings all of that together with a practical, business-focused approach to MVP development.",
    cards: [
      {
        title: "Complete IP Ownership",
        icon: '/images/data-protection-icn.png',
        text: "Your product remains yours. We establish confidentiality from the start and transfer the agreed source code and intellectual property to you upon project completion.",
      },
      {
        title: "Strong US Presence",
        icon: '/images/easy-commution-icn.png',
        text: "With a presence across key US markets, DevApp Grid makes collaboration easier through convenient communication and in-person meetings when required.",
      },
      {
        title: "Agile Development",
        icon: '/images/on-time-icn.png',
        text: "Short development cycles keep your MVP flexible. You can review progress, share feedback, and make informed adjustments throughout the build.",
      },
      {
        title: "Faster Market Entry",
        icon: '/images/cost-effective-icn.png',
        text: "We prioritize the functionality needed to validate your concept, helping you move from idea to a usable MVP in as little as 6\u20138 weeks.",
      },
      {
        title: "Future-Ready Technology",
        icon: '/images/custom-dp-icn.png',
        text: "We use modern technologies such as Flutter, React Native, Node.js, and cloud platforms to create MVPs that can evolve without forcing you to rebuild from scratch.",
      },
      {
        title: "Support After Launch",
        icon: '/images/dedicated-teams.png',
        text: "Our involvement continues beyond deployment. We help resolve issues, monitor performance, and improve the MVP as real user feedback starts shaping your product.",
      },
      {
        title: "Clear Communication",
        icon: '/images/quality-first-icn.png',
        text: "No black box development. You receive regular updates, clear timelines, and direct access to the team working on your product.",
      },
      {
        title: "Business-Driven Product Decisions",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Every feature has a reason to exist. We align your MVP with the outcome you're pursuing, whether that's market validation, early traction, investor interest, or a foundation for growth.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const smartwatchappdevelopment: ServicePage = {
  hero: {
    h1: "Apple Watch App Development Services by DevApp Grid",
    h2: "We Always Keep Track of Innovative Ideas for New Apps",
    text: "DevApp Grid helps businesses turn Apple Watch technology into a powerful channel for customer engagement. As an experienced Apple Watch app development company in the USA, we create custom watchOS applications that make brands more accessible through quick, convenient, and meaningful interactions. Our team develops feature-rich Apple Watch apps tailored to different industries, helping businesses extend their digital presence beyond the smartphone. From fitness and healthcare to commerce and lifestyle, DevApp Grid builds wearable experiences that align with your brand and business objectives. With expertise in modern watchOS development, we focus on responsive performance, intuitive interfaces, seamless connectivity, and practical functionality, helping your brand stay closer to customers throughout their day.",
    points: [
      "Experienced developers dedicated to your project",
      "Custom Apple Watch apps built around your business goals",
      "Scalable solutions designed for performance and growth",
      "Flexible engagement models to fit your project requirements",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Web, Mobile & Software Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Apple Watch App Development",
    paragraphs: [
      "Turn wearable technology into a practical extension of your digital product. Our Apple Watch app development services in the USA help businesses create focused experiences that deliver useful information and actions right from the user's wrist.",
      "Our wearable development team builds solutions for fitness and wellness, sports, healthcare, hospitality, e-commerce, and other mobile-first industries. We focus on quick interactions, clear interfaces, reliable device connectivity, and functionality designed specifically for the Apple Watch experience. Whether you want to extend an existing iPhone app or launch a dedicated watchOS experience, we create solutions that make your product more accessible, convenient, and engaging throughout the user's day.",
    ],
    image: "/images/app-watch-1.jpg",
    imageAlt: "Apple Watch app development company USA",
  },

  whyChoose: {
    title: "Why Choose Us as Your iOS App Development Partner",
    text: "Building an iOS app is about more than writing clean code; it\u2019s about creating a product that gives your business a competitive edge. Our iOS app development team brings together product strategists, UI/UX designers, developers, QA specialists, and technology experts to approach your app from every angle. Our iOS app development services cover product discovery, Swift engineering, UI/UX, API integration, testing, App Store readiness, and ongoing support. Our Swift app development services help teams build modern iOS experiences with clean native code, responsive interfaces, and reliable performance. You can hire iPhone app developers for native iOS builds, Swift engineering, UI/UX, integrations, App Store preparation, and ongoing support. We stay closely aligned with evolving Apple technologies, user expectations, and emerging product trends to create custom iOS applications that are intuitive, reliable, and built around your business goals. From the first concept to launch and beyond, we focus on turning your idea into an iOS experience that stands out in a crowded market.",
    image: "/images/why-choose-app-watch.jpg",
    imageAlt: "Why choose DevApp Grid for Apple Watch and iOS app development",
  },

  process: {
    title: "Apple Watch App Development Process",
    text: "We follow a focused development workflow designed specifically for wearable experiences, ensuring your Apple Watch app is purposeful, intuitive, and ready to perform in real-world use.",
    steps: [
      {
        title: "Strategy & Consultation",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your product vision, target users, business objectives, and the role your Apple Watch app will play within your broader ecosystem. Through ongoing collaboration, we define the right functionality, user flows, and technical direction before development begins.",
      },
      {
        title: "Apple Watch UI/UX Design",
        icon: '/svg/proces-icon-2.svg',
        text: "Our designers create interfaces specifically for the Apple Watch's compact screen and glance-based interactions. We focus on clear information hierarchy, effortless navigation, and quick actions to make every interaction feel natural and purposeful.",
      },
      {
        title: "Apple Watch App Development",
        icon: '/svg/proces-icon-3.svg',
        text: "Our developers turn the approved designs into a fully functional Apple Watch application using modern Apple technologies and development practices. We focus on responsive performance, device compatibility, seamless connectivity, and functionality that can adapt as your product evolves.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "Before launch, our QA team puts your Apple Watch app through detailed testing to identify usability issues, functional errors, compatibility concerns, and performance gaps. We refine every critical interaction to help ensure a smooth and dependable user experience.",
      },
      {
        title: "Product Release & App Store Launch",
        icon: '/svg/proces-icon-5.svg',
        text: "Once your Apple Watch application meets our quality standards, we prepare it for release and guide the submission process for the App Store. From final checks to launch readiness, we help make the transition from development to market as seamless as possible.",
      },
      {
        title: "Maintenance & Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "Our support doesn't end after launch. We provide ongoing maintenance to resolve technical issues, improve performance, maintain compatibility with new Apple updates, and introduce enhancements as your product evolves.",
      },
    ],
  },

  services: {
    title: "Apple Watch App Development Services",
    text: "Build a wearable experience that adds real value to your mobile product. Our Apple Watch app development services cover the strategy, design, development, integration, and ongoing optimization needed to create intuitive apps that are built for quick, convenient interactions and meaningful business outcomes.",
    cards: [
      {
        title: "Custom Apple Watch App Development",
        icon: '/images/custom-app-icn.png',
        text: "Every business has different goals. We develop tailored Apple Watch applications around your workflows, audience, and functionality, helping you create a wearable experience that adds real value to your brand.",
      },
      {
        title: "Apple Watch UI/UX Design",
        icon: '/images/android-app-consulting.png',
        text: "We design clean, glanceable interfaces that make important information easy to understand and actions easy to complete without overwhelming the limited screen space.",
      },
      {
        title: "Apple Watch App Upgrades",
        icon: '/images/app-upgrade-icn.png',
        text: "Technology and user expectations keep changing. We enhance your existing app with new capabilities, improved functionality, and performance updates to keep the experience relevant.",
      },
      {
        title: "Apple Watch Support & Maintenance",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Keep your application reliable after launch with ongoing technical support, performance monitoring, troubleshooting, compatibility updates, and feature improvements.",
      },
      {
        title: "Apple Watch App Security",
        icon: '/images/android-app-porting-icn.png',
        text: "Protect sensitive user and business information with security-conscious development practices, including appropriate authentication, encryption, secure data handling, and protected integrations.",
      },
      {
        title: "Apple Watch Bug Fixing",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Identify and eliminate issues before they impact users. Our team troubleshoots functional and performance problems, tests fixes across supported scenarios, and works to keep your application running smoothly.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hybridappdevelopment: ServicePage = {
  hero: {
    h1: "Hybrid App Development Services by Devapp Grid",
    h2: "Build a Cross-Platform Mobile App That Works Seamlessly on iOS and Android",
    text: "Our React Native development services cover strategy, modern web engineering, backend integration, QA, release preparation, and maintenance. We design, build, and deliver cross-platform apps that don't just launch; they perform. In today's mobile-first world, skipping a mobile app isn't just risky, it's a fast way to fall behind competitors who already have one. No matter where your business operates, a well-built React Native app, backed by developers who actually know what they're doing, can genuinely transform how customers find and engage with you. As a leading React Native development company in the USA, we bring cutting-edge technology to every app we build, offering full-scale React Native development services to businesses and brands worldwide. Our in-house team of developers has the experience to build custom apps for anyone, from scrappy startups to established enterprises, all tailored to fit exactly what each business needs.",
    points: [
      "Experienced developers dedicated to your project",
      "Custom PWAs built around your business goals",
      "Scalable solutions designed for performance and growth",
      "Flexible engagement models to fit your project requirements",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Trusted Web, Software & Mobile App Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Cross-Platform App Development Company USA",
    paragraphs: [
      "DevApp Grid is an experienced cross-platform app development company with over 8 years of experience delivering innovative and scalable mobile solutions. We have built a strong presence in the USA by helping businesses, startups, and enterprises turn their app ideas into high-performing cross-platform applications. Our experience across diverse industries and long-term client relationships reflect our commitment to quality, innovation, and reliable app development. We have developed numerous applications for various platforms. DevApp Grid has a zeal for cross-platform app development that makes us one of the most sought after development companies in the world.",
      "DevApp Grid is a leading name in Cross-Platform App Development Company USA. Our Cross-Platform App Developers are experts in their trade and provide clients with the right technology solutions in cross-platform application development. We are highly skilled in designing dynamic and interactive cross-platform apps with highly customized features.",
    ],
    image: "/images/hybrid-development-hd.jpg",
    imageAlt: "Android app development company USA",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid as Cross-Platform App Development Partner",
    text: "We are a trusted cross-platform app development company delivering scalable solutions for startups, SMBs, and enterprises across the USA. Businesses across the USA trust DevApp Grid for secure, scalable, and business-focused cross-platform app development.",
    image: "/images/why-choose-us-hb.jpg",
    imageAlt: "Cross-Platform app development partner",
  },

  process: {
    title: "Android App Development Process",
    text: "DevApp Grid works with Android driven strategies for Android application development. Our goal is to deliver the best Android app solution tailored to your business objectives. Our experienced development team delivers scalable solutions tailored to each business requirement. Finance, Banking, Application and social networking apps are some of our products that have featured on the app store.",
    steps: [
      {
        title: "iPhone App Consultation",
        icon: '/svg/proces-icon-1.svg',
        text: "Our expert R&D team works directly with the client, interacting and getting to the core of their business objective thereby throwing light on the exact requirements.",
      },
      {
        title: "iPhone App Design",
        icon: '/svg/proces-icon-2.svg',
        text: "In this step, we create a blueprint using UI & UX design tools creating a perfect blend of latest design features to suit your app needs.",
      },
      {
        title: "iPhone App Development Process",
        icon: '/svg/proces-icon-3.svg',
        text: "Once the requirements and design are finalized, our development team begins implementation. This allows the team to get to work immediately and deliver an end product that closely aligns with the client's initial requirements.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "With the development process completed, the app gets ready to be tested by a team of expert testers and quality approvers who search for discrepancies and fix the problem to ensure that the app is ready for launch.",
      },
      {
        title: "App Store Deployment",
        icon: '/svg/proces-icon-5.svg',
        text: "Once approved, we publish your application on the Apple App Store and ensure it complies with Apple's App Review Guidelines.",
      },
      {
        title: "Maintenance Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "At DevApp, it is not just about iPhone app development. Our ongoing maintenance and support services keep your application secure, optimized, and compatible with the latest iOS versions.",
      },
    ],
  },

  services: {
    title: "iPhone Application Development Services From DevApp Grid",
    text: "We are a prominent mobile app development company that offers scalable, reliable, and high-performance iPhone and Android App Development Services all around the globe.",
    appTypes: [
      "Music Application Development",
      "Hotel Application Development",
      "Picture editing Application Development",
      "Automotive App Development",
      "Travel & Hospitality Application Development",
      "Media Application Development",
      "Stock market Application Development",
      "Ebook Application Development",
      "Ecommerce Application Development",
      "On-demand Application Development",
    ],
    cards: [
      {
        title: "Custom iPhone App Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "At DevApp, we understand that your business is different from the others. Keeping this in mind, our iPhone app development solutions are customized to suit a particular business only.",
      },
      {
        title: "UI/UX Design",
        icon: '/images/android-app-consulting.png',
        text: "Being a top iPhone app development company, we always believe in creativity and innovation. Through our unique iPhone designs, we create an intuitive experience for the users.",
      },
      {
        title: "Quality Assurance",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "At DevApp, we conduct rigorous tests to ensure that all iPhone apps developed by our top iPhone app developers are without any bugs and run seamlessly.",
      },
      {
        title: "iPhone App Redesigning",
        icon: '/images/app-iIntegration-icn.png',
        text: "In addition to developing iPhone apps from scratch, we also have the potential to improve and upgrade your existing iPhone app design based on the present requirements of the industry.",
      },
      {
        title: "Enterprise iPhone Apps",
        icon: '/images/android-app-porting-icn.png',
        text: "Our feature-rich enterprise iPhone apps help to empower businesses and brands. Our enterprise iPhone apps integrate seamlessly with the existing business ecosystem to deliver exceptional results.",
      },
      {
        title: "iPhone App Support",
        icon: '/images/android-app-consulting.png',
        text: "Our iPhone app support service post development reduces the app downtime and ensures that it keeps functioning smoothly with increase in availability for the users.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const webdesign: ServicePage = {
  hero: {
    h1: "Web Design Company in USA",
    h2: "We Design, Build and Deliver High-Performing, Engaging Websites.",
    text: "We Design, Build, and Deliver Modern Websites That Make an Impact. DevApp Grid is a trusted and innovative web design company helping businesses and brands create engaging digital experiences. Our team combines creativity, modern design principles, and innovative technology to develop websites that are visually appealing, user-friendly, and built to achieve business goals. Whether you are a small business, startup, growing company, or established organization, DevApp Grid offers professional web design solutions tailored to your unique needs. Our goal is to create websites that clearly communicate your brand message, engage your target audience, and turn visitors into valuable customers. DevApp Grid is committed to delivering high-quality web design services for businesses across the USA and around the world. We help brands establish a strong online presence with responsive, conversion-focused, and search-engine-friendly websites designed for long-term growth.",
    points: [
      "Experienced designers dedicated to your project",
      "Custom websites built around your business goals",
      "Scalable solutions designed for performance and growth",
      "Flexible engagement models to fit your project requirements",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Website Design Company in the USA",
    text: "DevApp Grid brings together creative design, modern technology, and a business-focused approach to help organizations build stronger digital experiences. Our team focuses on understanding each project's unique requirements and delivering websites that are visually engaging, responsive, functional, and designed around real user needs. From initial planning to launch and ongoing improvements, we remain focused on quality, communication, and dependable delivery.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Web Design Company USA",
    paragraphs: [
      "Our experienced design team creates modern, engaging, and high-performing websites tailored to each client's brand and business objectives. We focus on combining creative design, intuitive navigation, responsive layouts, and seamless functionality to deliver websites that make a lasting impression. Every project is carefully planned and delivered with a strong focus on quality, communication, timelines, and budget. Whether you are a startup, growing business, or established enterprise, DevApp Grid provides professional web design solutions designed to strengthen your digital presence and help you connect with your target audience.",
      "If your existing website needs a fresh and modern look, our design specialists can transform it into a visually appealing and user-friendly digital experience. We understand current design trends, responsive layouts, user experience principles, and conversion-focused interfaces. Along with complete website design, we also create engaging graphics, banners, landing pages, and other visual assets that support your online identity.",
      "We can also modernize your current website to ensure it performs smoothly across desktops, tablets, and smartphones. DevApp Grid provides web design, web development, mobile application development, and digital marketing solutions to support businesses throughout their digital journey. We do more than create websites; we build engaging digital experiences that help businesses grow.",
    ],
    image: "", // image ho to path daal dein, khaali ho to text center mein aata hai
    imageAlt: "Web design company USA",
  },

  whyChoose: {
    title: "Why are We Different?",
    text: "DevApp Grid delivers complete web design solutions that combine creative thinking, modern technology, and user-focused experiences. Our services cover everything from visual design and interface creation to responsive development, eCommerce experiences, content management systems, online marketing support, and ongoing technical assistance. We use proven design practices and modern development technologies to create websites that are visually appealing, easy to navigate, fast, secure, and adaptable to different devices. Our team works closely with clients throughout the project to understand their goals and transform their ideas into practical digital experiences.",
    image: "/images/why-different-left.jpg",
    imageAlt: "Why DevApp Grid is different for web design",
  },

  techStack: {
    title: "Website Design Services",
    text: "DevApp Grid provides flexible website design solutions tailored to different industries, business models, and digital goals. Our areas of expertise include:",
    items: [
      "Responsive Website Design",
      "Application UI/UX Design",
      "Custom Template Design",
      "eCommerce Store Design",
      "Brand Identity & Design",
      "Product Interface Design",
      "2D and 3D Game Design",
      "SEO-Friendly Web Design",
    ],
  },

  process: {
    title: "Our Web Design Process",
    text: "",
    steps: [
      {
        title: "Requirements Gathering",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business, target audience, project goals, preferred features, and design expectations to establish a clear project direction.",
      },
      {
        title: "Analysis",
        icon: '/svg/proces-icon-2.svg',
        text: "Our specialists analyze the requirements, audience, competitors, technical considerations, and user expectations to define the right design strategy.",
      },
      {
        title: "Blueprint Development",
        icon: '/svg/proces-icon-3.svg',
        text: "We create a detailed website blueprint that outlines the structure, content flow, navigation, and visual direction so you can clearly understand the planned experience.",
      },
      {
        title: "Designing",
        icon: '/svg/proces-icon-4.svg',
        text: "Our designers transform the approved concept into an attractive, intuitive, and responsive interface that reflects your brand and supports a smooth user journey.",
      },
      {
        title: "Testing",
        icon: '/svg/proces-icon-5.svg',
        text: "Before launch, every website is thoroughly tested for usability, responsiveness, functionality, compatibility, performance, and security to ensure a reliable experience.",
      },
      {
        title: "Maintenance & Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "After launch, we provide ongoing website maintenance, improvements, updates, and technical assistance to keep your digital experience reliable and up to date.",
      },
    ],
  },

  services: {
    title: "Web Design and Development Services",
    text: "As a professional web design and development company, DevApp Grid delivers complete digital solutions focused on creativity, usability, performance, and business growth. Our experienced team combines thoughtful design with modern development practices to create websites that engage visitors and support measurable business goals.",
    cards: [
      {
        title: "Responsive Website Design",
        icon: '/images/rwd-icn.png',
        text: "Our responsive website designs adapt smoothly to desktops, tablets, smartphones, and other screen sizes. We focus on clear layouts, intuitive navigation, fast performance, and consistent visual experiences so your website remains engaging and easy to use across devices.",
      },
      {
        title: "Custom Website Design",
        icon: '/images/android-app-consulting.png',
        text: "Every business has its own identity, audience, and goals. DevApp Grid creates customized website experiences around your specific requirements, ensuring the design reflects your brand, communicates your value clearly, and provides a memorable experience for your visitors.",
      },
      {
        title: "Creative Website Redesign",
        icon: '/images/ui-ux-icn.png',
        text: "If your existing website feels outdated or no longer represents your business, DevApp Grid can refresh its visual experience with a modern and engaging design. We improve the interface, layout, usability, and overall presentation while preserving the essential functionality of your existing website.",
      },
      {
        title: "Creative Web Design Consultancy",
        icon: '/images/rwd-icn.png',
        text: "Our web design consultancy helps businesses identify opportunities to improve their digital presence, user experience, and conversion journey. We connect business objectives with customer expectations to create a practical design strategy that supports long-term growth.",
      },
      {
        title: "Landing Page Design",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "We create focused landing pages designed to communicate your offer clearly and guide visitors toward meaningful actions. Our landing page designs combine compelling visuals, clear messaging, intuitive layouts, and responsive functionality to support stronger engagement.",
      },
      {
        title: "e-Commerce Website Design",
        icon: '/images/android-app-porting-icn.png',
        text: "We design engaging eCommerce websites that make it easy for customers to explore products, understand offers, and complete purchases. Our approach combines attractive storefronts, intuitive navigation, responsive layouts, and user-friendly shopping experiences to support online business growth.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With Us",
    text: "DevApp Grid supports businesses with thoughtful design, reliable development, clear communication, and ongoing assistance. Our approach is built around creating useful digital experiences that align with business objectives and provide lasting value. Some of the reasons businesses choose to work with us include:",
    cards: [
      {
        title: "Comprehensive Solutions",
        icon:"/images/rwd-icn.png",
        text: "We provide complete digital solutions that go beyond visual design. From responsive websites and user interfaces to development, eCommerce experiences, and ongoing improvements, our approach helps create consistent and reliable digital experiences across platforms.",
      },
      {
        title: "Reliable Support",
        icon:"/images/letdiscuss-icon.png.webp",
        text: "Our relationship does not end when a website goes live. DevApp Grid provides ongoing technical assistance, maintenance, updates, and guidance to help keep your website stable, secure, functional, and aligned with your changing business requirements.",
      },
      {
        title: "Client-Centric Approach",
        icon:"/images/happy-client-cin.png.webp",
        text: "We place your business goals, audience, and expectations at the center of every project. Our team works closely with clients to understand their vision and create digital experiences that are useful for their customers and aligned with their business objectives.",
      },
      {
        title: "Dedicated In-House Team",
        icon:"/images/in-house-team.png",
        text: "Our projects are handled by dedicated professionals who work together throughout the design and development lifecycle. This approach supports consistent communication, greater project visibility, and better coordination from the initial concept through final delivery.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const uiuxdevelopment: ServicePage = {
  hero: {
    h1: "UI/UX Design and Development",
    h2: "DevApp Grid – A Professional and Experienced UI/UX Design and Development Company in the USA",
    text: "When it comes to UI/UX design and development, DevApp Grid delivers engaging, visually appealing, and user-focused digital experiences that help businesses connect with their target audience and turn visitors into loyal customers. Our UI/UX solutions are designed to provide a seamless and enjoyable experience across digital platforms. At DevApp Grid, our UI designers and front-end developers go beyond standard designs to create innovative, intuitive, and memorable interfaces. We help businesses establish a strong digital presence through creative UI/UX strategies that combine functionality, usability, and modern design.",
    points: [
      "Experienced Developers for Every Industry",
      "Customized Solutions at Competitive Prices",
      "Enjoy a Risk-Free Trial for 1 Week",
      "Flexible Hiring and Engagement Models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Trusted Web, Software & Mobile App Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "UI/UX Design and Development",
    paragraphs: [
      "DevApp Grid is a USA-based digital agency offering professional UI/UX design services for websites and mobile applications. Our team focuses on creating intuitive, user-centered interfaces that are both visually engaging and easy to navigate. We follow a well-defined design process that covers initial concepts, wireframes, prototypes, user flows, and high-fidelity mockups to transform ideas into polished digital products.",
      "Our experienced UI/UX designers in the USA create modern, functional, and responsive experiences tailored to each business. We combine creativity with usability to develop designs that strengthen your brand, meet current user expectations, and remain adaptable for future growth. Our designers work closely with you throughout the project to build an effective digital experience that supports your business goals and keeps your customers engaged.",
    ],
    image: "/images/ui-ux-Design-right.jpg",
    imageAlt: "UI/UX design and development company USA",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid for UI/UX Design and Development",
    text: "DevApp Grid provides high-quality UI/UX design and development services for businesses looking to create better digital experiences. Our skilled design team combines research, creativity, usability, and modern design practices to develop interfaces that are simple, engaging, and effective. We take the time to understand your business, audience, and objectives before creating a solution that fits your specific requirements. Rather than offering a one-size-fits-all approach, we build customized experiences that support your brand and business strategy. From early design concepts to the final product, our team works collaboratively with clients to ensure every detail is carefully planned and optimized for a smooth user experience.",
    image: "/images/why-choose-us-patern.jpg",
    imageAlt: "Why choose DevApp Grid for UI/UX design and development",
  },

  services: {
    title: "UI/UX Design and Development Services From DevApp Grid",
    text: "We are a professional UI/UX design and development company that creates intuitive, engaging, and user-friendly digital experiences for websites, mobile apps, and software products for businesses across the USA and around the globe.",
    appTypes: [
      "Website UI/UX Design",
      "Mobile App UI/UX Design",
      "SaaS & Dashboard Design",
      "eCommerce UX Design",
      "Wireframing & Prototyping",
      "Design Systems & Style Guides",
      "UX Research & Usability Testing",
      "UX Audit & Redesign",
      "Interaction & Micro-Animation Design",
      "Front-End UI Development",
    ],
    cards: [
      {
        title: "Custom UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Every product has its own users and goals. We design custom interfaces around your audience, brand, and business objectives, creating experiences that feel familiar, look polished, and make every action easy to complete.",
      },
      {
        title: "UX Research & Strategy",
        icon: '/images/android-app-consulting.png',
        text: "Good design starts with understanding people. We study your users, competitors, and business goals to map user journeys, uncover pain points, and build a clear design strategy before a single screen is created.",
      },
      {
        title: "Wireframing & Prototyping",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "We turn ideas into wireframes and interactive prototypes so you can see, click through, and test the experience early. This helps you refine the flow and make confident decisions before development begins.",
      },
      {
        title: "UI/UX Redesign",
        icon: '/images/app-iIntegration-icn.png',
        text: "If your website or app feels outdated or hard to use, we refresh it with a modern, intuitive design. We improve layouts, navigation, and visual style while keeping the features your users already rely on.",
      },
      {
        title: "Design Systems",
        icon: '/images/android-app-porting-icn.png',
        text: "We create reusable components, colour palettes, typography, and style guides that keep your product consistent across every screen and make future design and development faster and easier.",
      },
      {
        title: "Front-End UI Development",
        icon: '/images/android-app-consulting.png',
        text: "Our front-end developers turn approved designs into responsive, pixel-perfect interfaces. We make sure your product looks and works the way it was designed on desktops, tablets, and mobile devices.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const phpdevelopment: ServicePage = {
  hero: {
    h1: "PHP Development Company USA",
    h2: "DevApp Grid – A Trusted PHP Development Partner for Scalable, Secure, and High-Performing Digital Solutions",
    text: "DevApp Grid delivers reliable PHP development solutions designed to help businesses build stronger digital products and achieve long-term growth. Our experienced PHP developers create websites, web applications, custom platforms, and software solutions tailored to specific business requirements. We combine modern development practices, clean coding standards, and a user-focused approach to build fast, secure, and scalable digital experiences. Whether you are launching a new business or upgrading an existing platform, DevApp Grid provides the technical expertise and customized solutions needed to turn your ideas into successful digital products.",
    points: [
      "Experienced Developers with Industry Knowledge",
      "Tailored PHP Solutions at Competitive Rates",
      "Offer Risk-Free Trial for 1 Week",
      "Flexible Hiring and Engagement Options",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Offshore Mobile, Web and PHP Development Company",
    text: "Discover reliable technology solutions with DevApp Grid. As an experienced Mobile App, Software, Web, and PHP Development Company, we combine technical expertise with a structured development approach to create digital products that support business growth. From initial concept to long-term maintenance, our team focuses on delivering secure, scalable, and user-focused solutions.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Focused Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Our PHP Web Application Development Expertise",
    paragraphs: [
      "DevApp Grid provides professional PHP web development solutions designed to help businesses build, improve, and scale their digital platforms. Our experienced PHP developers combine technical expertise with a business-focused approach to create secure, reliable, and high-performing web applications. We aim to build long-term technology partnerships while delivering solutions tailored to each client's needs.",
    ],
    image: "/images/php-dev-right.jpg",
    imageAlt: "PHP web application development company USA",
  },

  techStack: {
    title: "PHP Web Development Services from DevApp Grid",
    items: [
      "Customer Relationship Management (CRM) Solutions",
      "Workflow and Human Resource Management (HRM)",
      "Enterprise Information System (EIS) Development",
      "Customized Business Application Development",
      "Supply Chain Management (SCM) Solutions",
      "Enterprise Resource Planning (ERP) Solutions",
      "Enterprise Portal Development",
    ],
  },

  benefits: {
    title: "Benefits of Our PHP Web Development Services",
    points: [
      "Secure and reliable development",
      "Simple and efficient management",
      "Faster development cycles",
      "Comprehensive technical support",
      "Budget-friendly development options",
      "Flexible database integration",
      "Smooth third-party integrations",
      "Cross-platform compatibility",
    ],
  },

  process: {
    title: "Our PHP Development Process",
    text: "",
    steps: [
      {
        title: "Requirements Discovery",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business objectives, target users, technical expectations, and project requirements through detailed research and discussions.",
      },
      {
        title: "Wireframe Planning",
        icon: '/svg/proces-icon-2.svg',
        text: "We evaluate the technical requirements and project scope, then prepare a clear wireframe and development plan that supports the intended user experience.",
      },
      {
        title: "UI/UX Design",
        icon: '/svg/proces-icon-3.svg',
        text: "Our designers turn the approved concepts into engaging interfaces with intuitive navigation, consistent visuals, and an experience tailored to your audience.",
      },
      {
        title: "PHP Application Development",
        icon: '/svg/proces-icon-4.svg',
        text: "Our developers build the application using clean, scalable, and efficient PHP code to deliver reliable functionality and ensure compatibility with modern technologies.",
      },
      {
        title: "Testing & Quality Assurance",
        icon: '/svg/proces-icon-5.svg',
        text: "Before launch, the application is thoroughly tested for functionality, performance, usability, security, and compatibility. Any identified issues are addressed before release.",
      },
      {
        title: "Product Deployment",
        icon: '/svg/proces-icon-6.svg',
        text: "Once everything is approved, we assist with the production release and deployment process, helping ensure that your PHP application goes live smoothly and efficiently.",
      },
    ],
  },

  services: {
    title: "PHP Development Services",
    text: "As a professional PHP development company, DevApp Grid delivers reliable, scalable, and high-performance web solutions tailored to your business needs. Our experienced developers use modern PHP frameworks and development practices to build secure, efficient, and user-friendly websites and web applications.",
    cards: [
      {
        title: "CMS Platform Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "We develop customized content management platforms that make it easier to create, organize, update, and manage digital content. Our CMS solutions are designed for scalability, usability, and strong security.",
      },
      {
        title: "API Platform Integration",
        icon: '/images/app-iIntegration-icn.png',
        text: "Our developers integrate APIs and external services to connect your PHP application with the tools and platforms your business already uses, creating a more connected and efficient digital ecosystem.",
      },
      {
        title: "PHP Migration",
        icon: '/images/android-app-porting-icn.png',
        text: "We help businesses upgrade legacy PHP applications to newer versions while preserving functionality and minimizing disruption. Our migration process focuses on compatibility, performance, and long-term maintainability.",
      },
      {
        title: "e-Commerce Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "We create powerful PHP-based e-commerce websites and applications with features that support product management, customer engagement, secure transactions, order processing, and business growth.",
      },
      {
        title: "Custom PHP Development",
        icon: '/images/android-app-consulting.png',
        text: "Our PHP specialists build custom web applications around your unique business processes. We use flexible architectural approaches to create solutions that are scalable, maintainable, and aligned with your operational goals.",
      },
      {
        title: "PHP Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid provides ongoing PHP support and maintenance to keep your application stable, secure, and performing efficiently. Our team can assist with updates, improvements, troubleshooting, and ongoing technical requirements.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose DevApp Grid for PHP Development",
    text: "Businesses work with DevApp Grid for PHP development because we combine technical expertise, practical project management, transparent communication, and a strong focus on delivering dependable digital solutions. Our approach is designed to provide value at every stage of the development journey.",
    cards: [
      {
        title: "Quality-First Development",
        icon: "/images/bqd-icn.png.webp",
        text: "Quality is built into every stage of our PHP development process. We use modern development practices, testing methods, and appropriate technologies to deliver applications that are reliable, secure, and built for long-term use.",
      },
      {
        title: "Clear and Consistent Communication",
        icon: "/images/letdiscuss-icon.png.webp",
        text: "We prioritize open communication throughout the project so you remain informed about progress, decisions, timelines, and deliverables. This collaborative approach helps keep development aligned with your expectations.",
      },
      {
        title: "Dedicated PHP Development Team",
        icon: "/images/in-house-team.png",
        text: "Our dedicated PHP professionals bring specialized technical knowledge and practical development experience to every project. They work closely with clients to solve complex challenges and build solutions that support business objectives.",
      },
      {
        title: "Cost-Effective PHP Development",
        icon: "/images/fixbg-icn-em.png",
        text: "We provide practical PHP development options that balance functionality, performance, and budget. Our flexible engagement approach helps businesses build quality applications without unnecessary development costs.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const joomladevelopment: ServicePage = {
  hero: {
    h1: "Joomla Development Company USA",
    h2: "DevApp Grid – A Trusted and Experienced Joomla Development Company",
    text: "We create, develop, and deliver high-performing Joomla websites tailored to modern business needs. DevApp Grid is an experienced Joomla development company offering comprehensive Joomla website development solutions for businesses of all sizes. Joomla is a powerful and widely adopted Content Management System (CMS) that enables businesses to build flexible and scalable digital platforms. Our skilled Joomla development team in the USA uses proven technologies and development practices to build secure, responsive, user-friendly, and feature-rich websites, web applications, and portals for both B2B and B2C businesses. DevApp Grid provides reliable Joomla development services designed to help businesses establish a strong online presence, improve customer engagement, and support long-term digital growth across the USA and international markets.",
    points: [
      "Experienced developers dedicated to your project",
      "Custom Joomla solutions built around your business goals",
      "Scalable solutions designed for performance and growth",
      "Flexible engagement models to fit your project requirements",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Offshore Mobile, Software and Joomla Development Company",
    text: "DevApp Grid delivers modern technology solutions designed to help businesses strengthen their digital presence and accelerate growth. With expertise across mobile applications, software development, and Joomla solutions, our team combines technical knowledge with a structured approach to create reliable and scalable digital products.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Focused Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Joomla Development",
    paragraphs: [
      "DevApp Grid delivers customized Joomla development solutions tailored to businesses of different sizes and industries. Our services include Joomla component development, application development, theme customization, and custom plugin development. Our skilled Joomla development team creates reliable modules and functionality designed around your specific business requirements.",
      "With extensive experience in Joomla development, our dedicated team combines technical expertise, continuous research, and a client-focused approach to build scalable and effective websites and web applications.",
    ],
    image: "/images/joomla-dev-right.jpg",
    imageAlt: "Joomla development company USA",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid as Your Joomla Development Partner",
    text: "DevApp Grid provides professional Joomla development services focused on quality, flexibility, and long-term value. Our experienced Joomla developers understand the platform in depth and build solutions that align with your business goals. We go beyond delivering development services by working as a dependable technology partner throughout your digital journey. Our personalized development approach allows us to create practical solutions while maintaining a strong focus on customer satisfaction.",
    image: "/images/why-choose-us-cl.jpg",
    imageAlt: "Why choose DevApp Grid as your Joomla development partner",
  },

  process: {
    title: "Our Joomla Development Process",
    text: "DevApp Grid follows a structured and transparent development methodology to ensure every Joomla project meets high standards for functionality, performance, security, and usability. From the initial discussion to post-launch support, our team follows a clear series of steps to deliver a dependable Joomla website or web application.",
    steps: [
      {
        title: "Requirements Gathering",
        icon: '/svg/proces-icon-1.svg',
        text: "We discuss your objectives, project scope, required features, and business expectations to establish a clear development foundation.",
      },
      {
        title: "Analysis",
        icon: '/svg/proces-icon-2.svg',
        text: "Our specialists evaluate the technical requirements, project complexity, and Joomla capabilities to determine the most suitable development strategy.",
      },
      {
        title: "Hire Joomla Web Developer",
        icon: '/svg/proces-icon-3.svg',
        text: "We assign an experienced Joomla developer or development team based on the project's technical needs and required expertise.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "Our QA specialists test the website for functionality, compatibility, performance, and usability to identify and resolve potential issues before launch.",
      },
      {
        title: "Deployment",
        icon: '/svg/proces-icon-5.svg',
        text: "After final approval and testing, we deploy the Joomla website or application and provide the necessary project handover information.",
      },
      {
        title: "Maintenance and Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "Once your website is live, our team can provide ongoing maintenance, updates, security improvements, troubleshooting, and technical assistance.",
      },
    ],
  },

  services: {
    title: "Joomla Development Services from DevApp Grid",
    text: "DevApp Grid provides a comprehensive range of Joomla design and development services for businesses looking to establish, improve, or expand their digital presence. Our customized Joomla solutions are designed to support specific business goals while delivering flexibility, scalability, and dependable performance.",
    appTypes: [
      "Joomla CMS installation and setup",
      "Custom Joomla module development",
      "Joomla theme customization and development",
      "Third-party API integration with Joomla",
      "Joomla component, plugin, and extension development",
      "Joomla portal and web application development",
      "Joomla website migration services",
      "Joomla maintenance and technical support",
    ],
    cards: [
      {
        title: "Joomla Web Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Hire Joomla developers from DevApp Grid to build responsive, secure, and high-performing websites for your business. We create Joomla-powered digital solutions that are designed around your goals and provide a strong foundation for long-term growth.",
      },
      {
        title: "HTML to Joomla Website Conversion",
        icon: '/images/android-app-porting-icn.png',
        text: "If you have an existing HTML website, DevApp Grid can transform it into a flexible Joomla CMS solution. Our team handles the conversion and migration process carefully to preserve important content and functionality while giving your website a more manageable and scalable platform.",
      },
      {
        title: "Joomla Portal Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "Our Joomla specialists develop customized B2B and B2C portals that match your operational requirements. We create portal solutions based on your business model, target audience, budget, and expected delivery timeline.",
      },
      {
        title: "Joomla Template Customization",
        icon: '/images/android-app-consulting.png',
        text: "Give your Joomla website a unique visual identity with customized templates. Our developers can modify layouts, design elements, and functionality to create a user experience that matches your brand and business requirements.",
      },
      {
        title: "Joomla e-Commerce Solutions",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Whether you need to launch a new online store or modernize an existing one, Joomla can provide a flexible foundation for e-commerce. DevApp Grid builds scalable and secure Joomla e-commerce solutions tailored to your products, customers, and business processes.",
      },
      {
        title: "Joomla Maintenance Services",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid provides ongoing Joomla maintenance to keep websites secure, stable, and up to date. Our support includes technical improvements, platform updates, troubleshooting, bug resolution, extension management, and other maintenance requirements.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose DevApp Grid for Joomla Development",
    text: "Businesses partner with DevApp Grid for Joomla development because we combine technical expertise, practical project management, responsive communication, and a commitment to delivering solutions that support long-term digital growth.",
    cards: [
      {
        title: "Cost-Effective Joomla Development",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid focuses on delivering strong value without compromising quality. Our Joomla development solutions are planned around your project scope and budget, helping you invest in the features and functionality that matter most to your business.",
      },
      {
        title: "Efficient Project Delivery",
        icon:'/images/him-icn.png.webp',
        text: "We understand that timely delivery is important for every business. Our organized development workflow, clear communication, and experienced team help move projects forward efficiently while maintaining the expected quality standards.",
      },
      {
        title: "Experienced Development Team",
        icon:'/images/in-house-team.png',
        text: "Our Joomla developers bring practical experience across custom websites, portals, integrations, extensions, and web applications. Each project is handled by professionals with the skills required to address its unique technical challenges.",
      },
      {
        title: "Responsive Communication",
        icon:'/images/letdiscuss-icon.png.webp',
        text: "Our team maintains clear and consistent communication throughout the project. We remain available to discuss progress, answer questions, address concerns, and provide technical assistance through convenient communication channels.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const wordpressdevelopment: ServicePage = {
  hero: {
    h1: "WordPress Development Company in USA",
    h2: "DevApp Grid – Your Trusted WordPress Development Partner in USA",
    text: "At DevApp Grid, we create modern, high-performing WordPress websites designed to support your business goals. Our experienced WordPress developers build responsive, secure, and user-friendly websites with the latest technologies and features. We provide tailored WordPress development services based on your unique requirements, target audience, and business objectives. Whether you need a new website, a custom WordPress solution, or improvements to an existing platform, our team delivers practical and scalable solutions that help your business grow. Partner with DevApp Grid to transform your ideas into a professional WordPress website that delivers a seamless experience across devices.",
    points: [
      "Skilled Developers with Industry Experience",
      "Tailored WordPress Solutions at Competitive Rates",
      "Enjoy a Risk-Free Trial for 1 Week",
      "Flexible Hiring and Engagement Options",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Offshore Mobile, Software and WordPress Development Company",
    text: "Discover reliable digital solutions with DevApp Grid, where technology, creativity, and strategic planning come together to support business growth. As an experienced development company, we deliver mobile app, software, and WordPress solutions designed around your specific goals. From initial concept to final deployment, our team focuses on creating scalable, user-friendly, and dependable digital products.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "WordPress Web Development",
    paragraphs: [
      "DevApp Grid delivers professional WordPress web development solutions designed to help businesses establish a strong and engaging online presence. Our experienced WordPress developers create customized websites that combine modern design, smooth functionality, and business-focused features. We use proven development practices and advanced technologies to build flexible websites that support your goals and help your business grow.",
      "DevApp Grid also provides ongoing technical assistance and gives clients complete ownership of their website source code. Whether you need a business website, blogging platform, corporate portal, or a fully customized WordPress solution, our development expertise can turn your concept into a reliable digital experience.",
    ],
    image: "/images/wordPress-dev-right.jpg",
    imageAlt: "WordPress web development company USA",
  },

  benefits: {
    title: "Why Choose DevApp Grid as Your WordPress Development Partner",
    text: "DevApp Grid has a skilled team of WordPress professionals capable of transforming your concepts into powerful, functional, and scalable digital solutions.",
    points: [
      "Professional WordPress Installation and Configuration",
      "Advanced Custom Coding and Development",
      "Custom WordPress Plugin and Template Development",
      "WordPress CMS, Theme Development, and Customization",
      "Third-Party and Data Integration",
      "Reliable WordPress Maintenance and Technical Support",
    ],
  },

  process: {
    title: "Our WordPress Web Development Process",
    text: "At DevApp Grid, our WordPress development process combines strategic planning, creative design, agile development, and thorough quality assurance. We begin by understanding your business requirements and researching your market before creating and delivering a solution tailored to your objectives. Below is the development process our team follows.",
    steps: [
      {
        title: "Requirements Gathering",
        icon: '/svg/proces-icon-1.svg',
        text: "We start by learning about your business, target audience, project expectations, and desired outcomes. This gives our team the information needed to define the right WordPress development direction.",
      },
      {
        title: "Research and Analysis",
        icon: '/svg/proces-icon-2.svg',
        text: "After defining the project scope, our team researches your industry, competitors, audience, and technical requirements. We then create a practical strategy to guide the development process.",
      },
      {
        title: "Designing",
        icon: '/svg/proces-icon-3.svg',
        text: "Our designers create the visual direction of your website, including its structure, layouts, navigation, visual elements, and overall user experience. The goal is to create an attractive and intuitive interface.",
      },
      {
        title: "Development",
        icon: '/svg/proces-icon-4.svg',
        text: "Our WordPress developers transform approved designs into fully functional websites. We build clean, scalable code and integrate the required features, plugins, APIs, and business functionality.",
      },
      {
        title: "Testing and QA",
        icon: '/svg/proces-icon-5.svg',
        text: "Before launch, our QA specialists evaluate the website across different browsers, devices, and scenarios. We identify and resolve functional, visual, performance, and compatibility issues to ensure a dependable final product.",
      },
      {
        title: "Launch",
        icon: '/svg/proces-icon-6.svg',
        text: "Once everything has passed our quality checks, we prepare the website for deployment and make it live. Our team can also provide post-launch assistance to help ensure a smooth transition.",
      },
    ],
  },

  services: {
    title: "WordPress Web Development Services from DevApp Grid",
    text: "DevApp Grid provides comprehensive WordPress development services built around your business needs. From customized websites and e-commerce platforms to integrations and ongoing support, our solutions are designed to deliver strong functionality, reliable performance, and an engaging user experience.",
    cards: [
      {
        title: "WordPress Customization",
        icon: '/images/android-app-consulting.png',
        text: "We customize WordPress websites around your brand identity, business model, and functional requirements. Our tailored solutions help create a website that feels unique while supporting your specific business objectives.",
      },
      {
        title: "Payment Gateway Integration",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid integrates secure and dependable payment gateways into WordPress websites to simplify online transactions. We focus on creating a smooth checkout experience while supporting reliable and secure payment processing.",
      },
      {
        title: "PSD to WordPress Conversions",
        icon: '/images/android-app-porting-icn.png',
        text: "Our development team converts PSD designs into responsive WordPress websites with accurate layouts and modern functionality. We focus on creating solutions that work consistently across browsers and follow search-friendly development practices.",
      },
      {
        title: "WordPress e-Commerce",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "We build WordPress e-commerce experiences that support product management, customer journeys, secure transactions, and streamlined shopping. Our solutions are designed to create a convenient online storefront and support long-term business growth.",
      },
      {
        title: "Responsive Web Designs",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "We create responsive WordPress websites that adapt smoothly to desktops, tablets, and mobile devices. Every layout is developed with usability, accessibility, performance, and consistent visual presentation in mind.",
      },
      {
        title: "WordPress Maintenance and Support",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid provides ongoing WordPress maintenance to keep your website secure, updated, stable, and performing properly. Our support services help address technical issues, updates, improvements, and other maintenance requirements after launch.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose DevApp Grid",
    text: "DevApp Grid combines technical expertise, thoughtful planning, transparent communication, and business-focused development to deliver dependable WordPress solutions. Here are some of the key reasons businesses choose to work with our team.",
    cards: [
      {
        title: "Experienced WordPress Development Team",
        icon:"/images/in-house-team.png",
        text: "DevApp Grid brings together skilled WordPress professionals with experience across design, development, integrations, customization, and optimization. Our team focuses on creating practical solutions that align technology with your business requirements.",
      },
      {
        title: "Client-Focused Approach",
        icon:"/images/happy-client-cin.png.webp",
        text: "We take time to understand your business, audience, challenges, and long-term goals before recommending a solution. This client-focused approach allows us to develop WordPress experiences that are relevant, practical, and aligned with your desired outcomes.",
      },
      {
        title: "Timely Project Delivery",
        icon:"/images/him-icn.png.webp",
        text: "We recognize that project timelines directly affect business plans and opportunities. Our development workflow is organized around clear milestones and efficient execution to help keep projects moving toward completion within the agreed timeframe.",
      },
      {
        title: "Cost-Efficient WordPress Solutions",
        icon:"/images/fixbg-icn-em.png",
        text: "Our WordPress development solutions are structured to provide strong value without compromising quality. We focus on selecting appropriate technologies, creating maintainable solutions, and optimizing development efforts to support a healthy return on your investment.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const magentodevelopment: ServicePage = {
  hero: {
    h1: "Magento Development",
    h2: "We Create, Develop, and Deliver High-Performance Magento Websites.",
    text: "Magento has established itself as a powerful and versatile e-commerce platform, offering online businesses a wide range of features, extensive customization options, and flexible shopping experiences. Its open-source architecture provides powerful capabilities for store management, search engine optimization, marketing, product catalogs, and customer engagement. At DevApp Grid, our experienced Magento development team creates scalable and customer-focused solutions designed around your business requirements. We combine technical expertise with a strategic development approach to build secure, flexible, and high-performing Magento stores that help businesses compete effectively in the modern e-commerce market.",
    points: [
      "Experienced Developers for Your Industry",
      "Customized Magento Solutions at Competitive Rates",
      "Get a Risk-Free Trial for One Week",
      "Flexible Hiring and Engagement Options",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Offshore Mobile, Software and Magento Development Company",
    text: "DevApp Grid delivers end-to-end technology solutions designed to help businesses build, improve, and scale their digital products. As a mobile app, software, and Magento development company in the USA, we combine technical expertise with a structured development approach to create solutions aligned with business goals. Our team focuses on innovation, performance, usability, and long-term scalability.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Magento Development USA",
    paragraphs: [
      "DevApp Grid delivers scalable and high-performance ecommerce solutions through its Magento development services. Our specialists help businesses streamline retail order management, store fulfillment, and retail associate platforms. We build customized Magento solutions and integrate third-party extensions to give your online store greater flexibility, scalability, and functionality. With a strong focus on performance and user experience, DevApp Grid helps businesses attract new customers, improve conversions, expand their product reach, and create engaging online shopping experiences. Our Magento development services enable retailers to build modern, feature-rich shopping platforms with an emphasis on intuitive design and seamless customer journeys.",
    ],
    image: "/images/magento-dev-right.jpg",
    imageAlt: "Magento development company USA",
  },

  benefits: {
    title: "Why Choose DevApp Grid as Your Magento Development Partner",
    text: "DevApp Grid brings together experienced web professionals who understand the technical and business requirements behind successful ecommerce platforms. Our Magento development solutions are designed with flexibility, performance, and long-term growth in mind. Key capabilities include:",
    points: [
      "Extensive ecommerce functionality",
      "Flexible architecture with reusable, maintainable, and easy-to-debug code",
      "Product comparison features for better purchasing decisions",
      "Efficient management of multiple online stores",
      "Powerful and flexible content management capabilities",
      "Support for a wide range of extensions and integrations",
      "Reliable data migration with a focus on data integrity",
      "SEO-ready ecommerce store development",
      "Support for simple, configurable, virtual, and digital products",
    ],
  },

  process: {
    title: "Our Process for Building a Magento Website",
    text: "DevApp Grid follows a structured Magento development process focused on understanding business goals, creating intuitive experiences, building reliable solutions, and delivering thoroughly tested ecommerce platforms. Our team can also integrate the required marketplace extensions and third-party tools to extend your store's capabilities.",
    steps: [
      {
        title: "Requirement Analysis",
        icon: '/svg/proces-icon-1.svg',
        text: "Our Magento specialists begin by gathering detailed information about your business, project goals, required features, and technical expectations. This stage creates a clear foundation for the development process.",
      },
      {
        title: "Creating a Wireframe",
        icon: '/svg/proces-icon-2.svg',
        text: "Once the requirements are defined, our team prepares a clear wireframe that maps out the store structure, page layouts, navigation, and key customer interactions.",
      },
      {
        title: "Application UI Design",
        icon: '/svg/proces-icon-3.svg',
        text: "At this stage, our designers transform the approved wireframe into a polished interface with a strong visual identity, intuitive navigation, and a customer-friendly shopping experience.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "Before launch, the complete Magento solution goes through detailed quality checks covering functionality, usability, compatibility, performance, and overall stability. This helps ensure the store performs reliably across real-world scenarios.",
      },
      {
        title: "Deploy Software Product",
        icon: '/svg/proces-icon-5.svg',
        text: "After the solution successfully passes quality assurance, our team prepares the Magento website for production deployment and ensures the final environment is configured for a smooth launch.",
      },
      {
        title: "Maintenance and Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "Our relationship continues after launch with ongoing technical assistance, maintenance, troubleshooting, and improvements. DevApp Grid can also provide regular updates to keep your Magento store secure, compatible, and optimized.",
      },
    ],
  },

  services: {
    title: "Magento eCommerce Development Services",
    text: "DevApp Grid offers a complete range of Magento ecommerce development services designed to help businesses launch, improve, and scale their online stores. Our services include:",
    appTypes: [
      "Magento Store Development",
      "Custom Design, Integration, Migration, Maintenance & Support",
      "Custom Magento Module Development",
      "Magento Mobile App Development",
      "Magento Theme Design and Customization",
      "Magento Extension Development and Integration",
    ],
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/android-app-consulting.png',
        text: "Our design team creates visually appealing Magento interfaces that make it easy for customers to browse products, navigate categories, and complete purchases. Every design is developed with usability, consistency, and customer engagement in mind.",
      },
      {
        title: "App Integration",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid can connect Magento stores with essential business systems such as payment gateways, ERP platforms, logistics solutions, inventory tools, and other applications to create a more connected ecommerce ecosystem.",
      },
      {
        title: "App Testing",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Our QA specialists test Magento applications across functionality, usability, compatibility, security, and performance to identify issues before launch and deliver a dependable ecommerce experience.",
      },
      {
        title: "Development Services",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid brings together experienced Magento professionals who build ecommerce applications using current development practices and technologies. Our team focuses on creating secure, scalable, and high-performing solutions aligned with each business requirement.",
      },
      {
        title: "Support & Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid continues to support clients after deployment with ongoing maintenance, technical assistance, troubleshooting, and performance improvements. Businesses can also choose a structured maintenance plan for continued Magento support.",
      },
      {
        title: "App Upgrade",
        icon: '/images/android-app-porting-icn.png',
        text: "We help businesses enhance their Magento applications with new features, improvements, integrations, and upgrades so their ecommerce platforms can continue evolving with changing customer and business needs.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With DevApp Grid",
    text: "DevApp Grid supports businesses with modern ecommerce development expertise and a structured approach to delivering Magento solutions. Our team focuses on building dependable platforms that can adapt to changing business requirements and customer expectations. Companies choose to work with us for several key reasons:",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:"/images/transparency-Integrity-icn.png",
        text: "DevApp Grid maintains clear communication throughout the project lifecycle. Clients receive regular updates on development progress, testing, milestones, and deliverables, giving them better visibility into the work being completed.",
      },
      {
        title: "Dedicated Teams",
        icon:"/images/bqd-icn.png.webp",
        text: "Our development professionals remain focused on the assigned project and its objectives. This dedicated approach allows clients to communicate with the team efficiently and receive focused technical support when needed.",
      },
      {
        title: "Client Satisfaction",
        icon:"/images/in-house-team.png",
        text: "We work with businesses of different sizes and industries while keeping project goals, communication, quality, and delivery timelines in focus. Our team aims to provide dependable solutions that address both immediate requirements and long-term ecommerce objectives.",
      },
      {
        title: "Fixed Cost",
        icon:"/images/fixbg-icn-em.png",
        text: "Development costs are determined by the scope, complexity, integrations, and functionality required for each project. DevApp Grid provides clear project estimates based on defined requirements, helping businesses understand the expected investment before development begins.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const drupalsdevelopment: ServicePage = {
  hero: {
    h1: "Drupal Development Company USA",
    h2: "Build Powerful, Scalable And High-Performing Drupal Websites With Us.",
    text: "DevApp Grid is a trusted Drupal development company providing customized solutions designed around your business goals. Our experienced Drupal developers specialize in creating secure, scalable, and user-friendly websites and web applications that deliver engaging digital experiences. With a strong focus on quality, performance, and innovation, we help businesses establish a powerful online presence with Drupal.",
    points: [
      "Experienced Developers With Industry Expertise",
      "Tailored Drupal Solutions At Competitive Rates",
      "Get Started With a Risk-Free Trial for 1 Week",
      "Flexible Hiring And Engagement Options",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Offshore Mobile, Web and Drupal Development Company",
    text: "DevApp Grid delivers end-to-end technology solutions designed to help businesses establish and expand their digital presence. As a mobile app, software, web, and Drupal development company in the USA, we combine technical capabilities with a structured development approach to create solutions that support business goals, improve digital experiences, and encourage sustainable growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Drupal Website Development",
    paragraphs: [
      "DevApp Grid delivers professional Drupal web development services across the USA, helping businesses build secure, scalable, and engaging digital platforms. Our expertise covers Drupal website design, customization, third-party integration, theme development, module development, and ongoing support. We create tailored Drupal intranets, web portals, eCommerce platforms, and enterprise web applications designed around specific business objectives. With extensive technical knowledge and an understanding of modern Drupal practices, our developers can handle complex projects while maintaining performance, usability, and scalability. DevApp Grid also follows structured development and quality assurance practices to ensure every website meets the required standards.",
    ],
    image: "/images/drupal-web-right.jpg",
    imageAlt: "Drupal website development company USA",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid as Your Drupal Development Partner",
    text: "DevApp Grid has a skilled team of Drupal professionals capable of handling projects of varying complexity. Our developers combine technical expertise with practical experience to create reliable and scalable Drupal solutions. We maintain regular communication throughout the project so that requirements, feedback, and expectations remain aligned. From the initial planning stage through deployment, our team focuses on delivering a solution that supports your business objectives while maintaining quality and performance.",
    image: "/images/why-choose-us-cl.jpg",
    imageAlt: "Why choose DevApp Grid as your Drupal development partner",
  },

  process: {
    title: "Our Drupal Web Development Process",
    text: "At DevApp Grid, we use a structured and transparent workflow to turn your Drupal requirements into a dependable digital solution. Each stage is carefully planned to maintain project quality, minimize risks, and ensure the final website or application meets your functional and business requirements.",
    steps: [
      {
        title: "Requirements Gathering",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business goals, project requirements, target audience, and technical expectations before assigning suitable Drupal resources.",
      },
      {
        title: "Creating a Wireframe",
        icon: '/svg/proces-icon-2.svg',
        text: "We translate the approved requirements into a clear wireframe while reviewing functionality, technical feasibility, navigation, and the overall user journey.",
      },
      {
        title: "Development",
        icon: '/svg/proces-icon-3.svg',
        text: "Our Drupal specialists begin development using suitable modules, themes, integrations, and coding practices to build the required solution.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "Our QA team thoroughly checks the website for functionality, compatibility, usability, and performance issues before the project moves toward launch.",
      },
      {
        title: "Deploy Software Product",
        icon: '/svg/proces-icon-5.svg',
        text: "After final approval and testing, we deploy the Drupal solution to the selected environment and provide the necessary access and project documentation.",
      },
      {
        title: "Maintenance and Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "Following launch, DevApp Grid continues to provide technical support, maintenance, security updates, and improvements to keep the Drupal application stable and efficient.",
      },
    ],
  },

  services: {
    title: "Drupal Web Development Services from DevApp Grid",
    text: "DevApp Grid helps businesses take advantage of Drupal through customized development services built around their individual goals. From modern websites to feature-rich web applications, our team creates flexible Drupal solutions focused on usability, performance, security, and long-term growth.",
    appTypes: [
      "Complete Drupal Web Development",
      "Drupal Website Design and Development",
      "Drupal Website Migration",
      "Custom Drupal Theme Development",
      "Drupal Third-Party Integrations",
    ],
    cards: [
      {
        title: "Drupal UI/UX Design",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid creates intuitive and visually engaging UI/UX experiences for Drupal websites and web applications. Our design approach focuses on clear navigation, responsive layouts, user engagement, and consistent visual elements while selecting technologies that align with the needs of each project.",
      },
      {
        title: "Drupal App Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our Drupal development team builds customized websites, web applications, content management platforms, and mobile-friendly digital experiences. We use modern development practices and carefully selected tools to create solutions that are scalable, maintainable, and aligned with your business requirements.",
      },
      {
        title: "Drupal Consulting",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Our Drupal consultants provide practical guidance for planning, architecture, implementation, and optimization. We evaluate your existing requirements and recommend suitable Drupal strategies that can improve functionality, simplify workflows, and support long-term digital growth.",
      },
      {
        title: "App Integration",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid integrates Drupal with external applications, APIs, business systems, and third-party platforms to extend functionality. These integrations can streamline workflows, connect data sources, and provide users with a more connected digital experience.",
      },
      {
        title: "Drupal Custom Solutions",
        icon: '/images/android-app-consulting.png',
        text: "We develop Drupal solutions tailored to specific operational and technical requirements. From custom functionality to specialized workflows, our team focuses on building reliable digital products while performing detailed checks throughout development to maintain quality and consistency.",
      },
      {
        title: "Drupal App Upgrade",
        icon: '/images/android-app-porting-icn.png',
        text: "Keep your Drupal application current with planned upgrades, security improvements, compatibility updates, and new capabilities. DevApp Grid helps modernize existing Drupal platforms so they remain secure, functional, and prepared for changing business and technology requirements.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose DevApp Grid for Drupal Development?",
    text: "DevApp Grid provides Drupal development services for organizations looking to create, improve, or maintain professional digital platforms. Our approach combines technical expertise, clear communication, dedicated resources, and structured project management to support successful Drupal implementations.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:"/images/transparency-Integrity-icn.png",
        text: "DevApp Grid believes in maintaining open communication and clear project processes from beginning to end. We keep clients informed about project progress, requirements, timelines, and deliverables while treating business information and project concepts with appropriate confidentiality.",
      },
      {
        title: "Dedicated Team of Drupal Developers",
        icon:"/images/in-house-team.png",
        text: "Our dedicated Drupal professionals bring practical development knowledge and experience to every engagement. They work closely with clients to understand project objectives and create Drupal solutions with scalable architecture, useful functionality, responsive experiences, and maintainable code.",
      },
      {
        title: "Cost-Effective Services",
        icon:"/images/fixbg-icn-em.png",
        text: "DevApp Grid offers practical Drupal development solutions designed to provide value without unnecessary development costs. We work to understand the required features and project scope so that resources can be planned efficiently while maintaining the expected level of quality and functionality.",
      },
      {
        title: "On-Time Delivery",
        icon:"/images/him-icn.png.webp",
        text: "DevApp Grid establishes project milestones and delivery expectations during the early stages of development. Our team follows an organized workflow to monitor progress, address potential delays, and work toward completing Drupal projects according to the agreed schedule.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const aspnetdevelopment: ServicePage = {
  hero: {
    h1: "ASP.NET Development Company USA",
    h2: "DevApp Grid Builds Collaborative Enterprise Web Applications Powered by ASP.NET Core Technology.",
    text: "ASP.NET is a cutting-edge, open-source web framework designed to facilitate the development of modern web applications and services using .NET. By harnessing the power of HTML5, CSS, and JavaScript, our DevApp Grid team builds sophisticated, high-performance websites that are capable of seamlessly scaling to accommodate millions of users. At DevApp Grid, we create desktop, web, and mobile applications capable of running on any operating system, using a rich set of tools, libraries, and languages to deliver modern, scalable, and high-performance software.",
    points: [
      "45 minutes of free consultation",
      "A strict non-disclosure policy",
      "Detailed Feature List Document",
      "Action plan to kick start your project",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Trusted Web, Software & Mobile App Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  techCards: {
    title: "Expert .NET Development Company Delivering Modern Business Solutions",
    paragraphs: [
      "We are a .NET Development Company that specializes in building high-quality solutions using the most recent ASP.NET technology and guarantee end-to-end development products that exceed our customers' expectations. ASP.NET is a web framework that lets the developer build server-side code logic with the help of C#, VB.net, and JavaScript languages.",
      "DevApp Grid specializes in developing robust and high-quality websites and web applications using HTML, CSS, JavaScript, and J#. Additionally, the company excels in building real-time applications by leveraging web sockets and SignalR technologies. For .NET developers, DevApp Grid offers expertise in utilizing ASP.NET and ASP.NET MVC with either C# or VB.net to create highly interactive user interfaces.",
    ],
    cards: [
      {
        title: "ASP.NET Core",
        icon: "/images/dot-net-icn-ms.png", // icon ka path daal dein, jaise "/images/dotnet-core.png"
        text: "ASP.NET Core is a platform for building various applications using tools, programming languages, and libraries.",
      },
      {
        title: "SSIS (SQL Server Integration Service)",
        icon: "/images/share-icn-ms.png",
        text: "SSIS is an integral part of Microsoft SQL Server, specifically designed for a wide range of data migration and data integration tasks.",
      },
      {
        title: "Blazor",
        icon: "/images/vs-icn-ms.png",
        text: "Blazor is a .NET frontend web framework that enables building interactive client-side web UI with C# and supports both client and server-side logic.",
      },
      {
        title: "Azure",
        icon: "/images/azur-icn-ms.png", 
        text: "The Azure cloud platform features more than 200 products and services that are designed to assist you in bringing new solutions to life, tackling today's challenges, and shaping the future.",
      },
    ],
  },

  about: {
    title: "Look at the Wider Spectrum; Build Secure Apps",
    paragraphs: [
      "ASP.NET Core supports industry-standard authentication protocols. Built-in features help protect your apps against cross-site scripting (XSS) and cross-site request forgery (CSRF). ASP.NET Core provides a built-in user database with support for multi-factor authentication and external authentication with Google, X, and more.",
    ],
    image: "/images/asp-dot-net-right.jpg",
    imageAlt: "Secure ASP.NET app development",
  },

  whyChoose: {
    title: "Benefits of Choosing ASP.NET for Web Development",
    text: "ASP.NET is compatible with Windows, Linux, and Mac operating systems, and it provides an advanced security system with built-in authentication and authorization features to protect websites against unauthorized access and malicious attacks. One of the benefits of choosing ASP.NET is that it is widely used and well renowned in the .NET and ASP.NET development industries. With DevApp Grid ASP.NET developers, you can develop solutions using C#, F#, and JScript.NET languages. It is easy to define the business logic, create custom functions, manage data, and interact with the database seamlessly.",
    image: "/images/asp-dot-net-left.jpg",
    imageAlt: "Benefits of choosing ASP.NET for web development",
  },

  benefits: {
    title: "Choose DevApp Grid for Custom ASP.NET Development Solutions Tailored to Your Business Needs",
    text: "DevApp Grid offers ASP.NET solutions that are both robust and industry-specific, embodying the key factors in choosing an ASP.NET development company that ensure quality, security, and scalability. We have a team of expert ASP.NET and C# developers who are well-versed in the latest technologies, user interfaces, and methodologies. We offer custom solutions as per our clients' requirements, such as:",
    points: [
      "Document management systems",
      "Content management system",
      "E-commerce based applications",
      "CRM (Customer Relationship Management)",
      "Online Shopping cart",
      "Travel Booking System",
      "Event management system",
      "Banking and investment system",
    ],
  },

  services: {
    title: "DevApp Grid Custom ASP.NET Development Services Offerings",
    text: "As one of the leading .NET development companies, we specialize in offering custom .NET application development services that will be completely result-oriented.",
    appTypes: [
      "ASP.NET Desktop App Development",
      ".NET Enterprise App Development",
      "Customized .NET Development",
      "ASP.NET Cloud Integration Services",
      "ASP.NET Migration and Upgradation",
      ".NET CMS Application Development",
      ".NET Consulting Services",
      ".NET Maintenance and Support",
    ],
    cards: [
      {
        title: ".NET Consulting Services",
        icon: '/images/android-app-consulting.png',
        text: ".NET consulting services offer businesses the resources and expertise necessary to fully leverage the .NET framework. DevApp Grid provides expert guidance for the planning, development, modernization, integration, and optimization of .NET-based solutions.",
      },
      {
        title: "ERP Implementation",
        icon: '/images/app-iIntegration-icn.png',
        text: "Enterprise Resource Planning (ERP) software helps businesses manage and automate their operations, including financials, supply chain management, and procurement. DevApp Grid specializes in ASP.NET ERP software development services to improve operations for businesses of all sizes.",
      },
      {
        title: "Azure Consultation",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "At DevApp Grid, we offer Microsoft Azure consulting services to help you build a cloud system architecture, migrate or modernize apps, and ensure effective performance. Our experienced cloud engineers will select the most efficient Azure services for your business, integrate and maintain them, and plan system upgrades.",
      },
      {
        title: "Dedicated Development Team",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "At DevApp Grid, we have a dedicated team of skilled engineers to work on your specific project, including options to hire .NET developers for full-time, hourly, or project-based work. The team can include software developers, testers, project managers, designers, and other specialists focused on delivering the project within a set timeframe and budget.",
      },
      {
        title: ".NET Maintenance and Support",
        icon: '/images/android-app-consulting.png',
        text: "Given the fast-paced digital environment of today, it's essential to maintain and support your .NET applications to ensure their long-term success. With DevApp Grid's thorough .NET maintenance and support services, you can be confident that your applications will stay strong, secure, and current, freeing you up to concentrate on your core business activities.",
      },
      {
        title: "ASP.NET Migration and Upgradation",
        icon: '/images/android-app-porting-icn.png',
        text: "ASP.NET Core is a modern, completely rewritten web framework for .NET. Updated ASP.NET apps can benefit from improved performance and access to the latest web development features. DevApp Grid offers top technical support to solve our clients' issues.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose DevApp Grid as Your .NET Development Partner in the USA?",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "We at DevApp Grid offer complete solutions for gathering requirements and developing and deploying applications. We provide diverse opportunities for developing applications across various industries and domains.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "Our dedicated team at DevApp Grid provides support 24/7 and in all time zones and handles our clients' inquiries. Once we start a project, we have a dedicated team that discusses it with clients and stakeholders, collects all the queries, and designs the solution based on them.",
      },
      {
        title: "Client Satisfaction",
        icon:'/images/fixbg-icn-em.png',
        text: "We at DevApp Grid believe in giving our customers a solid experience and providing the best solution based on their feedback when using our solutions.",
      },
      {
        title: "Fixed Cost",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid cannot alter the development cost to meet the client's requirements. Each model on a project has a specific cost that cannot change. We offer solutions that are interactive, scalable and perform better.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const angularjsdevelopment: ServicePage = {
  hero: {
    h1: "Angular JS Development",
    h2: "Build Scalable and Secure Web Applications",
    text: "In innovation of customized, ready to launch and enhancive functional featured application open source programming technologies contribute more. They are very convenient to meet your requirements with your expectations. Expand your market growth with the exceptional expertise of DevApp Grid top-notch Angular JS development company USA. Our skilled AngularJS developers are devoted to delivering cutting edge, scalable and innovative solutions to meet all the market needs as per the trends.",
    points: [
      "Customized App with Affordable Price",
      "Provide Risk-Free trial for 1 Week",
      "Flexible engagement models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Web, Mobile, and AngularJS Development Company",
    text: "Experience practical, scalable, and high-quality technology solutions with DevApp Grid. We provide Web, Mobile App, Software, and AngularJS development services with a structured approach designed around your business goals. From initial concept to launch and ongoing improvement, our team helps turn ideas into reliable digital products.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "AngularJS Development",
    paragraphs: [
      "DevApp Grid builds dynamic, responsive, and scalable web applications using AngularJS to deliver engaging user experiences and powerful business solutions. Our experienced AngularJS developers create modern single-page applications with clean interfaces, maintainable architecture, and reliable performance. Whether you need a new application or want to modernize an existing product, DevApp Grid delivers solutions aligned with your business goals.",
      "Our AngularJS development team combines proven development practices with modern tools and technologies to build secure, scalable, and high-performing applications for businesses across different industries.",
    ],
    image: "/images/angular-js-dev-right.jpg",
    imageAlt: "AngularJS development company USA",
  },

  benefits: {
    title: "Our Process for AngularJS Development",
    points: [
      "Understand your business goals, technical requirements, and project scope to define the right AngularJS development strategy.",
      "Assign experienced AngularJS developers who match your project's technical needs and development objectives.",
      "Keep you involved throughout development with clear communication, regular progress updates, and transparent project reporting.",
      "Analyze technical feasibility, project requirements, and architecture before recommending the most suitable AngularJS development approach.",
      "Perform thorough testing to identify issues, improve usability, and ensure a stable and reliable application.",
    ],
  },

  process: {
    title: "Our AngularJS Design and Development Approach",
    text: "At DevApp Grid, we focus on creating AngularJS applications that are fast, intuitive, scalable, and aligned with real business objectives. From planning and UI/UX design to development, testing, deployment, and ongoing support, our team follows a structured approach to deliver reliable digital products. We combine technical expertise with transparent communication to turn your ideas into practical, high-quality solutions.",
    steps: [
      {
        title: "Requirement Gathering",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business goals, target users, functional requirements, and technical expectations so the development team has a clear project direction.",
      },
      {
        title: "Creating a Wireframe",
        icon: '/svg/proces-icon-2.svg',
        text: "After gathering requirements, our AngularJS developers define the application structure, technology approach, and development roadmap. We collaborate with you to validate the proposed solution before development begins.",
      },
      {
        title: "Application UI Design",
        icon: '/svg/proces-icon-3.svg',
        text: "We design clean, intuitive, and responsive interfaces that make applications easy to navigate and pleasant to use. Our UI/UX approach focuses on usability, consistency, accessibility, and a smooth experience across devices.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "Quality is built into every stage of development at DevApp Grid. Our team performs functional, usability, performance, and compatibility checks to identify issues early and deliver a dependable application.",
      },
      {
        title: "Deploy Software Product",
        icon: '/svg/proces-icon-5.svg',
        text: "Once development and testing are complete, DevApp Grid prepares the application for deployment and launch. We ensure the production environment is configured correctly so users can access the application smoothly and securely.",
      },
      {
        title: "Maintenance and Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "Deployment is not the end of our partnership. DevApp Grid provides ongoing technical support, maintenance, performance improvements, and regular updates to keep your AngularJS application secure, stable, and aligned with evolving business needs.",
      },
    ],
  },

  services: {
    title: "AngularJS Development Services from DevApp Grid",
    text: "",
    appTypes: [
      "We build user-friendly AngularJS applications that work smoothly across modern browsers, screen sizes, and devices.",
      "Our developers follow established coding standards and quality practices to maintain clean, scalable code and deliver projects on time.",
      "We focus on delivering dependable solutions and building long-term client relationships through consistent quality and transparent communication.",
      "You get a dedicated team and a clear point of contact for communication, project coordination, maintenance, and technical support.",
      "Our AngularJS solutions integrate smoothly with third-party services, APIs, databases, and existing business systems.",
    ],
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid creates modern UI/UX experiences for AngularJS web applications with a strong focus on usability, responsiveness, accessibility, and performance. Our development team works with technologies such as AngularJS, JavaScript, HTML, CSS, Bootstrap, REST APIs, and modern backend systems to deliver interfaces that are both attractive and efficient.",
      },
      {
        title: "App Integration",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid integrates AngularJS applications with the services and systems your business already uses. We connect applications with REST APIs, databases, authentication services, payment platforms, and third-party tools to create a connected and efficient digital ecosystem.",
      },
      {
        title: "App Testing",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Testing is an essential part of every DevApp Grid project. We test AngularJS applications throughout development to identify functional issues, browser compatibility problems, performance bottlenecks, and usability concerns before launch.",
      },
      {
        title: "Development Services",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid provides end-to-end AngularJS development services, from application planning and frontend development to API integration, testing, deployment, and support. We build scalable, customized solutions that fit your workflows, technical requirements, and long-term business objectives.",
      },
      {
        title: "Support & Maintenance",
        icon: '/images/android-app-porting-icn.png',
        text: "DevApp Grid provides ongoing support for AngularJS web applications, helping you resolve issues, improve performance, and maintain a stable production environment. Our team can assist at every stage of the application lifecycle and provide maintenance when your business needs it.",
      },
      {
        title: "App Upgrade",
        icon: '/images/android-app-consulting.png',
        text: "As business requirements evolve, your application may need new features, improvements, or technology updates. DevApp Grid provides regular application upgrades and enhancements to keep your AngularJS solution relevant, efficient, and ready for future growth.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose DevApp Grid",
    text: "DevApp Grid combines experienced developers, practical engineering practices, and transparent project management to deliver cost-effective AngularJS web and mobile solutions. We focus on building technology that supports your business goals, improves efficiency, and creates long-term value. Businesses choose DevApp Grid because of our commitment to quality, communication, and reliable delivery.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "DevApp Grid keeps clients informed throughout development with clear progress updates, transparent communication, and regular reporting. Your feedback is incorporated throughout the project so the final product stays aligned with your expectations.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides dedicated AngularJS developers who stay focused on your project from planning through delivery. Our team works closely with you to maintain clear priorities, consistent progress, and attention to detail.",
      },
      {
        title: "Agile Development",
        icon:'/images/bqd-icn.png.webp',
        text: "DevApp Grid uses Agile practices such as Scrum and Kanban to organize development into manageable iterations. Regular planning, reviews, and feedback help reduce unnecessary rework and keep the project moving toward clear milestones.",
      },
      {
        title: "Safe & Secure Development",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid treats security as an important part of application development. Our AngularJS solutions follow secure development practices and are designed with appropriate authentication, authorization, validation, and data-protection measures based on project requirements.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const mvpsoftwaredevelopment: ServicePage = {
  hero: {
    h1: "MVP Software Development Company",
    h2: "Build Scalable and Secure Web Applications",
    text: "Validate your idea before investing months into building a full-scale product. As a trusted MVP software development company, DevApp Grid transforms your concept into a focused, functional product that can be tested in real market conditions. We help startups and businesses turn their ideas into market-ready MVPs with a practical and results-driven approach. Our custom MVP software development process is built around your goals, helping you validate assumptions, gather real user feedback, and refine your product direction with confidence. Whether you are a startup founder, growing business, or enterprise team, DevApp Grid helps you reduce development risks, attract investors, understand your users, and move forward with a clear path toward full-scale product development. Great products are built by validating the right ideas at the right time. We help you build what matters most.",
    points: [
      "Dedicated MVP development team",
      "Flexible collaboration and communication",
      "Industry-focused development expertise",
      "Flexible engagement models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Your Trusted MVP Software Development Partner for Long-Term Growth",
    text: "DevApp Grid does more than deliver a finished MVP and walk away. We become a practical extension of your product team, helping you ask the right questions, control scope, prioritize features, and make decisions that support both your users and business goals. From discovery through launch and post-launch improvements, you work with a consistent team that understands your product deeply. With DevApp Grid, you gain a development partner focused on building a product that can grow with your business.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  techStack: {
    title: "Technologies We Use for Custom MVP Software Development",
    text: "DevApp Grid selects the technology stack for each MVP based on your product goals, target users, performance requirements, and timeline. From web and mobile development to cloud-based solutions, we use proven technologies that support fast development, reliable performance, and future scalability.",
    items: [
      "Ionic",
      "Laravel",
      "React Native",
      "PhoneGap",
      "Flutter",
      "Angular",
      "Xamarin",
      "Apache Cordova",
      "jQuery Mobile",
    ],
  },

  about: {
    title: "As a Custom MVP Software Development Agency, DevApp Grid Delivers Real-World Results",
    paragraphs: [
      "Our USA-based MVP software developers have worked with startups, SMBs, and enterprises across the USA and worldwide for over a decade, helping businesses develop custom MVP software that validates ideas, accelerates market entry, and supports long-term growth. We know exactly what separates an MVP that generates traction from one that sits unused after launch. The difference is not technology; it is strategy.",
      "Every MVP development project we take on starts with a focused discovery process. We work with you to identify your core user, define the one problem your product must solve, and strip the feature list down to what actually matters. Then we build it cleanly, quickly, and with scale in mind from the first day.",
      "Whether you are a startup founder validating a concept or an experienced product leader testing a new market, our MVP software development agency delivers a product you can put in front of actual users, real investors, and real stakeholders with confidence. We do not just write code; we help you make the right product decisions at every step.",
    ],
    image: "/images/app-idea-devapp.jpg",
    imageAlt: "Custom MVP software development agency",
  },

  whyChoose: {
    title: "Transform Your Business Idea into Reality With DevApp Grid MVP Software Development Services",
    text: "Transforming a great idea into a successful product needs more than just development; it demands clarity, speed, and the right strategy. We help you move from concept to a version 1.0 of a focused and testable product that delivers real value from day one. We focus on building only what matters the most, ensuring your MVP is lean, functional, and aligned with your business objectives. Our custom MVP software development approach is designed to help you test your idea in the market quickly, gather actionable user insights, and make informed decisions before scaling. From defining core features to designing intuitive user experiences and developing a reliable product, we guide you through every stage with precision. Whether you are launching a new venture or validating a product idea within your organization, we ensure your MVP sets the foundation for long-term success in the competitive USA market.",
    image: "",
    imageAlt: "",
  },

  services: {
    title: "Custom MVP Software Development Services for Startups and Enterprises",
    text: "DevApp Grid offers a complete range of MVP software development services for startups, growing businesses, product teams, and enterprises. Whether you need to validate a single idea, build a web or mobile product, or launch a SaaS platform, our development approach is tailored to your product stage, goals, budget, and timeline.",
    cards: [
      {
        title: "Single-Feature MVP",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Sometimes one strong feature is enough to validate your product idea. DevApp Grid's single-feature MVP approach focuses on your core hypothesis, allowing you to put a focused product in front of real users and collect valuable feedback. We keep the scope focused, develop efficiently, and help you learn what your users actually need before expanding the product.",
      },
      {
        title: "Pilot MVP Development",
        icon: '/images/android-app-consulting.png',
        text: "A pilot MVP is a functional, small-scale version of your broader product vision, designed to test usability, performance, and market demand. DevApp Grid builds pilot MVPs that give you a working product to present to early users, stakeholders, and investors, helping you validate the concept before committing to full-scale development.",
      },
      {
        title: "MVP Web Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Your web MVP should deliver a reliable experience from the first release, even when it focuses on only a few core functions. DevApp Grid builds fast, clean, browser-based MVPs around the functionality your users need most. We use modern frameworks and scalable architecture so your product can grow with new features without requiring a complete rebuild.",
      },
      {
        title: "MVP App Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "Mobile MVPs require strong performance, intuitive UX, and a consistent experience across devices. DevApp Grid develops MVP mobile apps for iOS, Android, and cross-platform environments using technologies such as Flutter and React Native. We build with scalability in mind so future features can be added without restarting your mobile product from scratch.",
      },
      {
        title: "Clickable Prototype & UI/UX Design",
        icon: '/images/android-app-porting-icn.png',
        text: "Our UI/UX design process focuses on creating intuitive, user-centered experiences that bring your product vision to life before development begins. DevApp Grid creates high-fidelity, interactive prototypes that demonstrate the look and feel of your product. These prototypes help you validate the concept with users, communicate your vision to stakeholders, and gain investor confidence before full development begins.",
      },
      {
        title: "SaaS MVP Development",
        icon: '/images/android-app-consulting.png',
        text: "Building a SaaS product requires a strong technical foundation from the beginning. DevApp Grid's SaaS MVP development covers core product functionality, authentication, subscription workflows, integrations, and cloud infrastructure. We build lean SaaS MVPs that can support early customers while providing a foundation for future features, users, and integrations.",
      },
      {
        title: "MVP Consulting & Strategy",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Not sure what your MVP should include or exclude? DevApp Grid's MVP consulting and strategy service helps you make those decisions before development begins. We define your target users, map the core user journey, prioritize essential features, and create a practical roadmap for your first release. You get a focused MVP plan that your development team can execute and your stakeholders can clearly understand.",
      },
      {
        title: "MVP Recovery & Takeover",
        icon: '/images/android-app-consulting.png',
        text: "Started an MVP with another team and hit a roadblock? DevApp Grid can step in. Our engineers review your existing codebase, identify what can be retained, and create a clear plan to move the product forward. We can help address technical debt, improve stability, complete unfinished features, and prepare stalled MVPs for launch without unnecessarily rebuilding everything from scratch.",
      },
      {
        title: "MVP to Full Product Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Your MVP is validated and ready to grow. DevApp Grid can continue with you through the full product lifecycle, from MVP to a complete, production-ready software platform. Keeping the development team involved reduces handovers and knowledge gaps while preserving a deep understanding of your product, users, and technical foundation. As your needs grow, we help you scale with confidence.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose DevApp Grid for MVP Software Development",
    text: "Choosing the right MVP development partner can make a major difference to your product's success. DevApp Grid combines focused product strategy, experienced development, transparent communication, and scalable engineering to help founders and product teams turn ideas into testable products. Our approach is designed to reduce unnecessary development risk and help you learn from real users early.",
    cards: [
      {
        title: "Experienced Software Development Team",
        icon:'/images/data-protection-icn.png',
        text: "Our experienced software development team works across modern web, mobile, and business applications. We bring practical engineering knowledge to each MVP project, helping you make faster decisions, avoid common development mistakes, and build around what your users actually need.",
      },
      {
        title: "Dedicated Development Team",
        icon:'/images/easy-commution-icn.png',
        text: "You get a consistent team of developers, designers, product specialists, and QA professionals who understand your product from the beginning. With fewer handovers and better continuity, the same team can take your MVP from initial planning through development and launch.",
      },
      {
        title: "End-to-end Transparency",
        icon:'/images/on-time-icn.png',
        text: "You always know where your project stands. Regular updates, clear milestones, shared project tracking, and direct communication with the development team provide visibility throughout the project. You can follow progress without unnecessary delays or uncertainty.",
      },
      {
        title: "Built to Scale From Start",
        icon:'/images/cost-effective-icn.png',
        text: "DevApp Grid builds clean, maintainable software from the first sprint. When your MVP is validated and ready to grow, the technical foundation is prepared for expansion, helping you add features and users without rebuilding the product from the ground up.",
      },
      {
        title: "NDA-Protected Engagement",
        icon:'/images/custom-dp-icn.png',
        text: "Your product idea and project information deserve careful protection. DevApp Grid can work under appropriate confidentiality and non-disclosure agreements, helping keep your product concept, features, technical plans, and business information confidential throughout the engagement.",
      },
      {
        title: "Flexible Collaboration and Communication",
        icon:'/images/dedicated-teams.png',
        text: "DevApp Grid provides flexible communication and collaboration designed around your team's working style. We keep communication clear, responsive, and structured through regular meetings, project updates, and direct access to the team working on your product.",
      },
      {
        title: "Flexible Engagement Models",
        icon:'/images/quality-first-icn.png',
        text: "Whether you need a fixed-scope MVP or a dedicated development team for ongoing work, DevApp Grid offers flexible engagement models that can fit your budget, timeline, and development requirements. We work with you to choose an approach that matches your product goals.",
      },
      {
        title: "End-to-end Capability",
        icon:'/images/letdiscuss-icon.png.webp',
        text: "From product strategy and UI/UX design to development, testing, launch, and post-MVP scaling, DevApp Grid can support the complete product journey. One coordinated team helps maintain continuity, clear accountability, and consistent product knowledge from the first concept through delivery.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const nodejsdevelopment: ServicePage = {
  hero: {
    h1: "Node JS Development Company",
    h2: "We Design, Build and Deliver Top Ranking Node JS Websites.",
    text: "Node JS is an expanding technology that is grabbing the market of development technologies. It is fully fledged with chatting features, multimedia sharing, real-time tracking, and all the trending demands are more powerfully created by using this technology. As a leading Node JS based app development company USA, we are happy to consistently deliver highly scalable, result-driven, state-of-the-art innovative solutions to take your business to its new heights. Our expert and skilled Node JS developers are efficient in creating client-satisfying, extremely efficient, and enhancive software and app solutions for your needs.",
    points: [
      "Industry Specific Dedicated Developers",
      "Customized App with Affordable Price",
      "Provide Risk-Free trial for 1 Week",
      "Flexible engagement models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Offshore Mobile, Software and Node JS Development Company",
    text: "Experience reliable, scalable, and innovative technology solutions with DevApp Grid. As a professional Mobile App, Software, and Node JS Development Company, we combine modern technologies, experienced developers, and a structured development approach to help businesses build powerful digital products. Partner with DevApp Grid to turn your ideas into secure, high-performing, and future-ready solutions.",
  },

stats: [
  { value: "10+", label: "Years of Experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Node JS Development",
    paragraphs: [
      "DevApp Grid is a trusted technology development company delivering innovative digital solutions for businesses worldwide. Our Node JS development services help businesses build fast, scalable, secure, and high-performing web applications. Node JS enables both frontend and backend development, making it an ideal technology for real-time applications, APIs, enterprise platforms, and modern web solutions.",
      "Our experienced Node JS developers work closely with your team to understand your business requirements, implement the latest technologies, and deliver reliable solutions that support long-term growth.",
    ],
    image: "/images/node-js-right.jpg",
    imageAlt: "Node.js app development company USA",
  },

  process: {
    title: "Process We Follow for Node JS Development",
    text: "At DevApp Grid, we follow a structured and collaborative development process to transform your ideas into reliable Node JS applications. From initial discovery and planning to development, testing, deployment, and ongoing support, our team focuses on quality, transparency, and measurable results.",
    steps: [
      {
        title: "Discover and Plan",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business objectives, target audience, technical requirements, and project goals. Our team works closely with you to define the scope, features, technology stack, timeline, and development roadmap.",
      },
      {
        title: "Design",
        icon: '/svg/proces-icon-2.svg',
        text: "Our UI/UX team creates intuitive interfaces and user journeys based on your requirements. We focus on usability, responsiveness, accessibility, and a consistent visual experience across devices and platforms.",
      },
      {
        title: "Development",
        icon: '/svg/proces-icon-3.svg',
        text: "Our experienced Node JS developers build the application using clean, maintainable, and scalable code. We follow modern development practices to create secure and high-performance solutions.",
      },
      {
        title: "QA and Testing",
        icon: '/svg/proces-icon-4.svg',
        text: "Before deployment, our QA team performs comprehensive testing to identify and resolve functional, performance, security, and compatibility issues. We ensure the application meets the agreed requirements and delivers a reliable user experience.",
      },
      {
        title: "Deployment and Launch",
        icon: '/svg/proces-icon-5.svg',
        text: "Once the application passes our quality checks, we prepare the production environment and deploy the Node JS solution. Our team carefully manages the launch process to ensure a smooth transition with minimal disruption.",
      },
      {
        title: "Maintenance and Updates",
        icon: '/svg/proces-icon-6.svg',
        text: "After launch, DevApp Grid continues to support your application with maintenance, monitoring, security updates, performance optimization, bug fixes, and new feature development. We remain available to help your application evolve with your business.",
      },
    ],
  },

  services: {
    title: "Node JS Development Services from DevApp Grid",
    text: "As a professional Node JS development company, DevApp Grid provides a wide range of development services tailored to the unique requirements of every business. Our solutions are designed to deliver performance, scalability, security, and an excellent user experience. Here are some of our key Node JS development services:",
    appTypes: [
      "Full Custom Node JS Application Development",
      "Real-Time Chat and Communication Applications",
      "Content Management System Development",
      "Single Page Application Development",
      "E-commerce and Online Shopping Development",
      "API and Plugin Development with Node JS",
      "Real-Time Data and Analytics Applications",
    ],
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "At DevApp Grid, we create intuitive and engaging user experiences that make Node JS applications easy to navigate and enjoyable to use. Our UI/UX specialists combine modern design principles with business requirements to create interfaces that are both attractive and highly functional.",
      },
      {
        title: "API & App Integration",
        icon: '/images/android-app-consulting.png',
        text: "Our Node JS developers integrate third-party services and APIs to extend application functionality. From payment gateways and authentication systems to communication platforms and external business tools, we build secure integrations that work seamlessly with your application.",
      },
      {
        title: "Quality Assurance & Testing",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid follows a comprehensive testing process to ensure every Node JS application performs reliably across different environments. Our QA team checks functionality, performance, security, usability, and compatibility before the final deployment.",
      },
      {
        title: "Custom Development Services",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid provides end-to-end Node JS development services for startups, growing businesses, and enterprises. Our dedicated development teams build scalable web applications, backend systems, REST APIs, real-time platforms, and custom software solutions according to your business requirements.",
      },
      {
        title: "Support & Maintenance",
        icon: '/images/android-app-porting-icn.png',
        text: "DevApp Grid provides ongoing technical support and maintenance after deployment to keep your Node JS applications secure, stable, and up to date. Our team monitors application performance, resolves issues, and implements improvements whenever required.",
      },
      {
        title: "Application Upgrades",
        icon: '/images/android-app-consulting.png',
        text: "As your business grows, your application needs to evolve. DevApp Grid helps upgrade existing Node JS applications with new features, improved performance, enhanced security, and modern technologies while maintaining application stability.",
      },
    ],
  },

  benefits: {
    title: "Why Choose DevApp Grid as Your Node JS Development Partner",
    text: "DevApp Grid delivers customized Node JS solutions focused on performance, scalability, security, and long-term business value. With Node JS development, you get:",
    points: [
      "High Performance and Scalability",
      "Fast and Efficient Development",
      "Efficient Data Processing",
      "Easy Deployment and Execution",
      "Cross-Platform Compatibility",
      "Flexible and Customizable Applications",
    ],
  },

  whyUs: {
    title: "Why Companies Partner With DevApp Grid",
    text: "DevApp Grid combines experienced developers, modern technologies, transparent communication, and a quality-focused approach to deliver dependable digital solutions. Our clients partner with us because we focus on their business goals and build solutions that are designed for long-term success.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "At DevApp Grid, transparency is an important part of every project. We keep clients informed throughout the development lifecycle with clear communication, regular updates, and agreed project milestones. This collaborative approach ensures you always have visibility into the progress of your project.",
      },
      {
        title: "Dedicated Development Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides dedicated developers and specialized teams who focus on your project requirements. Our professionals collaborate closely with clients to build reliable, scalable, and maintainable applications while maintaining a strong focus on quality and timely delivery.",
      },
      {
        title: "Client Satisfaction",
        icon:'/images/bqd-icn.png.webp',
        text: "At DevApp Grid, client satisfaction is at the heart of our development process. We combine quality assurance, modern development practices, responsive communication, and a collaborative approach to ensure the final solution meets your expectations and business objectives.",
      },
      {
        title: "Transparent Pricing",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid believes in clear and transparent pricing. Project costs are determined according to the scope, features, technical requirements, resources, and engagement model selected by the client. We provide clear estimates so you can plan your development investment with confidence.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const pythondevelopment: ServicePage = {
  hero: {
    h1: "Python Development Company",
    h2: "Build Scalable and Secure Web Applications",
    text: "Looking for a reliable Python development company to bring your ideas to life? DevApp Grid provides professional Python development services tailored to businesses of all sizes. Our experienced developers build scalable, secure, and high-performance Python applications that help businesses streamline operations, improve efficiency, and achieve their digital goals. Hire dedicated Python developers to turn your project requirements into powerful software solutions.",
    points: [
      "Experienced Python Development Team",
      "Scalable and High-Performance Solutions",
      "Custom Python Application Development",
      "Secure and Reliable Development",
      "Transparent Communication and On-Time Delivery",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Grow Your Business with a Leading Python Software Development Company",
    text: "Building a successful digital product requires a clear understanding of your business goals, user expectations, technology requirements, security, and long-term scalability. At DevApp Grid, we combine modern Python technologies, proven development practices, and a user-focused approach to create reliable digital solutions that support sustainable business growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Outsource Python Development Services to Accelerate Your Business Growth",
    paragraphs: [
      "Python is a versatile and powerful programming language used to build modern, scalable, and feature-rich business applications. Its flexibility makes it an excellent choice for web development, artificial intelligence, machine learning, automation, and data-driven solutions. With a rich ecosystem of frameworks and open-source libraries, Python provides a strong foundation for ambitious digital products and long-term growth.",
      "As a Python software development partner, DevApp Grid creates responsive, scalable, secure, and high-performing websites, web applications, APIs, and mobile solutions using modern Python tools, frameworks, and libraries.",
    ],
    image: "/images/Python-web-development.webp",
    imageAlt: "Python web development company USA",
  },

  whyChoose: {
    title: "Why Choose Python for Modern Web Development?",
    text: "Python combines simplicity, performance, flexibility, and a mature ecosystem, making it a strong choice for modern web applications. Here are some key advantages of using Python:",
    image: "/images/Python-Business.webp",
    imageAlt: "Why choose Python for web development",
  },

  highlights: {
    items: [
      {
        title: "Rapid Prototyping",
        text: "Python enables teams to turn ideas into working prototypes quickly, helping businesses validate concepts, test features, and move from planning to development with greater speed.",
      },
      {
        title: "Flexible Development",
        text: "Python frameworks such as Django and Flask provide flexible foundations for developing everything from lightweight applications to complex, enterprise-ready platforms.",
      },
      {
        title: "Rich Ecosystem",
        text: "Python offers an extensive ecosystem of libraries and packages that help developers integrate advanced functionality, reduce development effort, and build reliable solutions efficiently.",
      },
    ],
    title: "",
    text: ""
  },

  process: {
    title: "Our Python Development Process for Successful Projects",
    text: "A structured development process helps keep projects focused, transparent, and aligned with business objectives. At DevApp Grid, we follow practical development standards and a collaborative approach to deliver dependable Python solutions. Our process includes:",
    steps: [
      {
        title: "Discover and Plan",
        icon: '/svg/proces-icon-1.svg',
        text: "We review your requirements, business objectives, target users, and technical needs. Our team evaluates feasibility, identifies potential risks, and defines a clear roadmap for development.",
      },
      {
        title: "Designing Intuitive Experiences",
        icon: '/svg/proces-icon-2.svg',
        text: "We create clean, intuitive, and user-friendly experiences with thoughtful interactions. Designs are planned for smooth navigation, accessibility, and consistency across devices.",
      },
      {
        title: "Developing Scalable Solutions",
        icon: '/svg/proces-icon-3.svg',
        text: "Our developers build secure and maintainable solutions using clean architecture, proven coding standards, efficient logic, and scalable development practices.",
      },
      {
        title: "Product Launch and Growth",
        icon: '/svg/proces-icon-4.svg',
        text: "We prepare the application for release through final checks, launch planning, deployment support, and optimization so your product can reach its audience with confidence.",
      },
      {
        title: "Testing & Optimization",
        icon: '/svg/proces-icon-5.svg',
        text: "We test functionality, usability, security, compatibility, and performance across relevant scenarios. Issues are resolved promptly to deliver a stable and dependable product.",
      },
      {
        title: "Support & Maintenance",
        icon: '/svg/proces-icon-6.svg',
        text: "We provide ongoing maintenance, monitoring, improvements, and technical support. Regular updates help keep your Python application secure, reliable, and aligned with evolving business needs.",
      },
    ],
  },

  services: {
    title: "Python Development Services from DevApp Grid",
    text: "DevApp Grid delivers scalable, responsive, and reliable Python solutions designed for startups, growing businesses, and established organizations. Our services help turn ideas into practical digital products built for long-term performance across web and mobile apps, from aspiring startups to agile enterprises.",
    appTypes: [
      "Python Consulting & Strategy",
      "Python Prototype Development",
      "Python Enterprise Application Development",
      "Python Console Application Development",
      "Python Desktop Application Development",
      "Python Web Application Development",
      "Custom Python Software Development",
      "Python Game Development",
    ],
    cards: [
      {
        title: "Python API Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Build secure and reliable APIs using Python to connect applications, services, and data. We develop RESTful and event-driven integrations that support efficient communication and dependable data exchange.",
      },
      {
        title: "Python Mobile App Development",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid develops lightweight and responsive application solutions that help businesses extend their digital presence. Our team focuses on practical functionality, smooth user experiences, and solutions aligned with your business goals.",
      },
      {
        title: "Python Migration Services",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Move legacy applications and data to modern Python-based environments with a structured migration strategy. DevApp Grid helps reduce disruption, improve reliability, and modernize outdated systems for better performance.",
      },
      {
        title: "Python Game Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "Python provides a practical foundation for game development through readable syntax, reusable components, and a broad development ecosystem. Work with DevApp Grid to transform your game concept into a polished and engaging digital experience.",
      },
      {
        title: "Python Website Development",
        icon: '/images/android-app-porting-icn.png',
        text: "Partner with DevApp Grid for Python web development services that combine strong functionality, responsive design, and reliable performance. We create feature-rich websites that deliver smooth user experiences and strengthen your digital presence.",
      },
      {
        title: "Python CMS Development",
        icon: '/images/android-app-consulting.png',
        text: "Build scalable content management solutions with Python to organize, manage, process, and access business content efficiently. DevApp Grid focuses on secure, maintainable CMS platforms that can grow with your organization.",
      },
      {
        title: "Django Framework Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Leverage Django and Python to build secure, scalable, and high-performing web applications. DevApp Grid combines modern development practices with Python expertise to help businesses accelerate innovation and deliver dependable digital products.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose DevApp Grid For Your Python Development Project?",
    text: "Choosing DevApp Grid for Python development means working with a focused technology partner committed to quality, transparency, and practical solutions. Here are the advantages of working with our team:",
    cards: [
      {
        title: "Agile Methodology",
        icon:'/images/Agile-Methodology.png',
        text: "We use Agile practices to support iterative development, regular feedback, clear communication, and quick adaptation as project requirements evolve.",
      },
      {
        title: "Skilled Python Developers",
        icon:'/images/Skilled-Python-Programmers.png',
        text: "Work with developers who apply modern Python frameworks, development standards, and practical engineering practices to build maintainable and high-quality solutions.",
      },
      {
        title: "Premium Code Quality",
        icon:'/images/Premium-Code-Quality.png',
        text: "We prioritize clean, maintainable, and well-structured code. Reviews and testing help improve reliability, performance, security, and long-term maintainability.",
      },
      {
        title: "Flexible Engagement Models",
        icon:'/images/Flexible-Hiring-Models.png',
        text: "Choose an engagement model that fits your project requirements, whether you need dedicated support, ongoing development, or a focused project-based team.",
      },
      {
        title: "Full Source Code Ownership",
        icon:'/images/Frame.png',
        text: "Maintain complete ownership and access to your project source code. We follow confidentiality and security practices designed to help protect your intellectual property.",
      },
      {
        title: "Commitment to Project Timelines",
        icon:'/images/Excellent-Communication-Skills.png',
        text: "We establish clear milestones and delivery targets while using organized project management practices to keep development moving efficiently and transparently.",
      },
      {
        title: "Clear Communication",
        icon:'/images/Excellent-Communication-Skills.png',
        text: "We maintain open communication throughout the project with regular progress updates, feedback, and discussions to keep priorities aligned with your expectations.",
      },
      {
        title: "Efficient Delivery",
        icon:'/images/Faster-Turnaround-Time.png',
        text: "Our streamlined workflows and iterative development practices help reduce unnecessary delays while maintaining attention to quality, security, and project requirements.",
      },
      {
        title: "Confidentiality & NDA",
        icon:'/images/Fully-Signed-NDA.png',
        text: "We treat project information and intellectual property with care. Confidentiality agreements and secure development practices help provide a trusted environment from initial consultation through final delivery.",
      },
      {
        title: "Flexible Exit Policy",
        icon:'/images/Easy-Exit-Policy.png',
        text: "We treat project information and intellectual property with care. Confidentiality agreements and secure development practices help provide a trusted environment from initial consultation through final delivery.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const crmsoftwaredevelopment: ServicePage = {
  hero: {
    h1: "Custom CRM Software Development Company USA",
    h2: "Build Scalable and Secure Web Applications",
    text: "DevApp Grid is a certified custom CRM software development company in the USA, delivering purpose-built CRM systems that help businesses manage customers better, close more deals, and grow faster. We have helped startups, SMBs, and enterprises across the USA replace disconnected tools with a single CRM that actually fits their workflows. Hire a dedicated CRM software developer who doesn\u2019t just write code but also understands your sales process, your team\u2019s daily needs, and your long-term goals.",
    points: [
      "Local presence in the USA",
      "Industry-specific dedicated CRM software developers",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Why Businesses Partner with DevApp Grid for CRM Software Development",
    text: "We are a certified CRM software development company in the USA, having delivered 1500+ digital solutions across 15+ industries and 23+ countries. From early-stage startups to established enterprises, businesses trust DevApp Grid to build CRM systems that drive actual growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  techStack: {
    title: "Technologies We Use for Custom CRM Software Development",
    text: "DevApp Grid brings together the right tools, the right team, and the right approach to deliver CRM software development that works in the real world. We use modern frameworks and cloud-ready technologies to build systems that are fast, reliable, and ready to scale alongside your business.",
    items: [
      "Ionic",
      "Laravel",
      "React Native",
      "PhoneGap",
      "Flutter",
      "Angular",
      "Xamarin",
      "Apache Cordova",
      "jQuery Mobile",
    ],
  },

  about: {
    title: "Trusted CRM Software Development Company with Dedicated CRM Experts",
    paragraphs: [
      "Your business runs on relationships, and the right CRM system can change how you manage every single one. We go beyond off-the-shelf tools. As a trusted CRM software development company, we build systems that match how your team actually works. From sales pipelines and contact management to automated follow-ups and reporting dashboards, every feature is designed around your users. Our certified developers take the time to understand your process before writing a single line of code, which means you get a CRM that your team actually wants to use, not one they work around.",
      "We offer custom software development services across various industries, including healthcare CRM software development, real estate CRM software development, finance, retail, and logistics. Our USA-based team has worked with startups, SMBs, and enterprises, each with different needs, different data, and different goals. No matter where you are in your CRM journey, we help you move forward with clarity. From replacing spreadsheets with a scalable system to integrating your CRM with your existing tools, we make the process straightforward and the outcome measurable.",
    ],
    image: "/images/app-idea-devapp.jpg",
    imageAlt: "Trusted CRM software development company",
  },

  whyChoose: {
    title: "Custom CRM Software Development Solutions Built for Business Growth",
    text: "We are a leading software and mobile app development company in the USA and across the globe. Companies are choosing us because we prioritize custom features. We don\u2019t push a one-size-fits-all system. Instead, we start by listening and understanding the customer lifecycle, the sales team\u2019s workflows, reporting needs, and growth plans. From there, we design and build a CRM that feels natural from day one. Our agile approach means you stay in the loop throughout the process, with regular demos, clear timelines, and no surprises at delivery. Our team specializes in custom CRM software development solutions that are secure, scalable, and easy to maintain long-term. We build CRM solutions on proven frameworks and cloud-ready architectures. Whether you need role-based access, automated workflows, third-party integrations, or a mobile-ready interface, we handle the full scope of development. You are not just hiring a development partner; with DevApp Grid, you are investing in a technology partner for success.",
    image: "",
    imageAlt: "",
  },

  services: {
    title: "Custom CRM Software Development Services We Offer",
    text: "As a full-service CRM software development company in the USA, we offer a complete range of solutions for businesses of all sizes. Our certified developers work across industries and use cutting-edge technologies to deliver CRMs that are secure, scalable, and built to perform. Every service is backed by a transparent engagement model so you always know what to expect.",
    cards: [
      {
        title: "Custom CRM Software Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Generic CRM platforms are designed for everyone, which means they are perfectly suited for no one. As a trusted custom software development company, we build custom CRM solutions tailored to your workflows, goals, and business needs to improve efficiency and growth. We map your sales process, service workflows, and reporting requirements, then develop a CRM that fits like it was made for you, because it was. From contact and deal management to workflow automation and custom dashboards, every feature serves a real purpose. You get exactly what you need without paying for what you don\u2019t.",
      },
      {
        title: "CRM Integration Services",
        icon: '/images/android-app-consulting.png',
        text: "Most businesses already use a range of tools, including email platforms, ERPs, marketing systems, payment gateways, and more. Our CRM software development services include accurate integration that connects your new CRM with your existing ecosystem. We work with REST APIs, webhooks, and third-party connectors to ensure data flows cleanly across your platforms. The result is a unified view of every customer interaction, without manual data entry, duplicate records, or information gaps slowing your team down.",
      },
      {
        title: "CRM Migration and Upgrade",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Still running an outdated CRM or struggling with a platform your team has outgrown? We help businesses migrate cleanly to a new system with zero data loss and minimal disruption. Our team assesses your current setup, cleanses and maps your data, and manages the full migration lifecycle. If your existing CRM needs modernization rather than replacement, we also offer upgrade services, improving performance, adding new modules, and extending functionality without starting from scratch.",
      },
      {
        title: "CRM Consulting and Strategy",
        icon: '/images/app-iIntegration-icn.png',
        text: "Not sure where to start, or whether to build, buy, or customize? Our CRM consulting services help you make the right call before investing a dollar in development. We assess your current customer management process, identify the gaps, and recommend a roadmap that fits your goals and budget. Whether you need help selecting the right tech stack, planning integrations, or restructuring your pipeline logic, our CRM software development experts guide you through every decision. You walk away with a clear, actionable strategy, not a generic report.",
      },
      {
        title: "Enterprise CRM Development",
        icon: '/images/android-app-porting-icn.png',
        text: "Large organizations need a CRM that handles scale: thousands of contacts, complex sales hierarchies, multi-team access controls, and reporting requirements. Our enterprise CRM development services deliver exactly that. We build robust, multi-tenant systems with role-based permissions, advanced workflow automation, and seamless integration with ERP and BI platforms. As a trusted custom CRM software development company, we have the experience to architect CRM systems that perform under real enterprise demands, without compromising on speed, security, or user experience.",
      },
      {
        title: "CRM Analytics and Reporting",
        icon: '/images/android-app-consulting.png',
        text: "Data is only valuable when you can act on it. Our CRM systems include powerful analytics dashboards that give your leadership team real-time visibility into sales performance, customer behavior, pipeline health, and revenue forecasts. We build custom reports tailored to your KPIs, with visual charts, drill-down filters, and exportable views. Instead of pulling data from multiple sources and building manual spreadsheets, your team gets the answers they need instantly right inside the CRM.",
      },
      {
        title: "AI-powered CRM Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "The most effective CRM for software development teams and forward-thinking businesses today includes AI at its core. DevApp Grid builds AI-powered CRM features that go beyond data storage: think lead scoring models that rank prospects by conversion likelihood, predictive churn alerts, smart follow-up suggestions, and automated sentiment analysis from customer communications. We integrate machine learning directly into your CRM workflows, so your team can focus on relationships while the system handles the intelligence layer.",
      },
      {
        title: "CRM Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Launching a CRM is the beginning, not the end. Our team provides ongoing support and maintenance services to keep your system running at peak performance. We handle bug fixes, security patches, feature improvements, and performance tuning as your business grows. If your team grows, adds new product lines, or changes its sales process, we update your CRM to match. You always have a reliable technical partner available, so your CRM stays current, secure, and fully aligned with your business.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose DevApp Grid as Your Custom CRM Software Development Company",
    text: "We combine technical depth with a genuine understanding of customer relationship challenges. Here is what makes us the right partner for CRM software development in the USA.",
    cards: [
      {
        title: "Data Protection/Signed NDA",
        icon:'/images/data-protection-icn.png',
        text: "Every project begins with a signed NDA. Your business data, customer information, and CRM architecture remain fully confidential throughout the engagement. We follow strict security practices and compliance standards so you can move forward with complete confidence.",
      },
      {
        title: "Agile Methodology & Flexible Engagement Models",
        icon:'/images/easy-commution-icn.png',
        text: "We follow an agile development process with regular sprint reviews, demos, and progress updates. Choose from fixed-price, hourly, or dedicated developer models depending on your project scope and budget. Flexibility is built into how we work, not an afterthought.",
      },
      {
        title: "CRM Expertise Across Industries",
        icon:'/images/on-time-icn.png',
        text: "Our team has hands-on experience building CRMs across various sectors. From healthcare CRM software development services that meet HIPAA compliance requirements to serving as a dedicated real estate CRM software development company for agents and brokers, we understand the unique workflow, data needs, and compliance standards that each industry demands. That expertise goes directly into every CRM we build.",
      },
      {
        title: "Quality-first Approach",
        icon:'/images/cost-effective-icn.png',
        text: "Every CRM we build goes through rigorous testing: functional, integration, performance, and security. We don\u2019t release until the system is ready. Our quality-first culture means fewer post-launch issues, smoother adoption, and a system that your team can rely on from day one.",
      },
      {
        title: "Hire Dedicated CRM Developers",
        icon:'/images/custom-dp-icn.png',
        text: "Need to scale fast or extend your internal team? You can hire dedicated CRM software developers from DevApp Grid who work exclusively on your project. Our developers are vetted, experienced, and ready to contribute from the first week, with no lengthy ramp-up or onboarding overhead.",
      },
      {
        title: "Full-stack CRM Development",
        icon:'/images/dedicated-teams.png',
        text: "We handle the entire development lifecycle in-house, including UI/UX design, backend development, database architecture, API integrations, cloud deployment, and QA. You work with one accountable team from start to finish, which means fewer handoffs, cleaner communication, and faster delivery.",
      },
      {
        title: "Certified Dedicated Team",
        icon:'/images/quality-first-icn.png',
        text: "Our developers hold certifications across leading platforms and cloud technologies. We bring proven expertise to every CRM software development engagement, whether it is a greenfield build or a complex migration from a legacy system.",
      },
      {
        title: "Post-deployment Support",
        icon:'/images/letdiscuss-icon.png.webp',
        text: "We offer ongoing support, performance monitoring, and regular updates to keep your CRM running at its best. As your business grows and your needs increase, your CRM grows with it. We stay with you for the long term.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const rubyonrailsdevelopment: ServicePage = {
  hero: {
    h1: "Ruby on Rails Development Company in USA",
    h2: "DevApp Grid – A Professional and Expert Ruby on Rails Development Company",
    text: "We Design, Build and Deliver High-Performance Ruby on Rails Websites and Applications. Strengthen your brand presence in the digital world with distinctive, scalable, and reliable Ruby on Rails software development services from DevApp Grid. Our result-driven solutions help businesses and brands attract more customers, expand their reach, engage larger audiences, and drive sustainable sales and revenue growth.",
    points: [
      "Industry-Specific Dedicated Developers",
      "Customized Applications at Affordable Prices",
      "Provide Risk-Free Trial for 1 Week",
      "Flexible Engagement Models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Web, Mobile & Software Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  techStack: {
    title: "Ruby on Rails Versions We Use",
    items: [
      "Rails 5",
      "Rails 3 and lower",
      "Rails 4",
      "Ruby 2.2.x and lower",
    ],
  },

  about: {
    title: "Ruby on Rails Development",
    paragraphs: [
      "DevApp Grid provides services to support offshore companies and SMEs. Many web development firms improve bottom-line results with Ruby on Rails development, and DevApp Grid is one of them. Our team provides support in RoR web development in the USA. Our expert hiring model helps you extend your team in order to gain a competitive advantage. You manage your Ruby on Rails developer from a remote location, get timely project updates, and take complete charge of your team. Our RoR developers will work exclusively for you to boost your business with the latest trends and provide QA for this.",
    ],
    image: "/images/ruby-rail-dev-right.jpg",
    imageAlt: "Ruby on Rails development company USA",
  },

  benefits: {
    title: "Why Choose DevApp Grid as ROR Development Partner",
    text: "DevApp Grid is globally the best ROR development company which provides customized solutions for your ideas.",
    points: [
      "We believe in concepts like Convention over Configuration and DRY (Do not Repeat Yourself).",
      "We practice SCRUM and DSDM combined with best Web 2.0 standards.",
      "We have industry best Quality Assurance processes in place.",
      "We follow expert development processes which save you time and money.",
      "We follow best coding practices covering code coverage, code review and code optimization techniques.",
      "We use tools like Basecamp and Redmine for better project and communication management.",
    ],
  },

  process: {
    title: "Process We Follow To Build ROR Web Development",
    text: "As a top Ruby web development company, we believe that web development is the larger goal. For completing this big goal, there are multiple steps in the form of milestones that need to be done right in order to complete the larger goal of web development.",
    steps: [
      {
        title: "Ideation and Evaluation",
        icon: '/svg/proces-icon-1.svg',
        text: "To ensure smooth running of process, we evaluate client ideas, expand on them and develop a sound strategy.",
      },
      {
        title: "UI/UX Design",
        icon: '/svg/proces-icon-2.svg',
        text: "The ideas then undergo designing to give them a structure and to make sure that final outcome looks good and is user friendly.",
      },
      {
        title: "Selection of ROR Developer",
        icon: '/svg/proces-icon-3.svg',
        text: "We select expert RoR developer from our team of dedicated resources.",
      },
      {
        title: "Coding",
        icon: '/svg/proces-icon-4.svg',
        text: "Our expert developers build highly efficient codes using platforms that will make your website compatible to the changing technology market trends.",
      },
      {
        title: "Testing & Promotion",
        icon: '/svg/proces-icon-5.svg',
        text: "The final application then undergoes testing to ensure it is safe and secure.",
      },
      {
        title: "Periodic Report Generation",
        icon: '/svg/proces-icon-6.svg',
        text: "Control and manage your project and get periodic reports about your project.",
      },
    ],
  },

  services: {
    title: "ROR Web Development Services from DevApp Grid",
    text: "DevApp Grid has earned the reputation of being one of the top Ruby on Rails companies because of the wide array of Ruby on Rails development services offered to the clients. Be it a start-up, small or medium sized business, or a large organization, we have Ruby on Rails web development solutions for everyone, according to the needs and budget.",
    appTypes: [
      "Ruby on Rails CMS",
      "Ruby on Rails layout design",
      "Ruby on Rails web services integration",
      "Powerful coding skills",
      "Ruby on Rails Ajax Solution",
      "Custom Ruby on Rails Development",
      "Ruby on Rails migration & porting",
    ],
    cards: [
      {
        title: "RoR API and Migrations",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Ruby on Rails is a great solution for your product. However, it is already written in another language. Being one of the leading Ruby on Rails companies, we have the expertise and experience to help businesses like yours migrate your existing data to the Rails app or create RoR APIs.",
      },
      {
        title: "Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Being a top Ruby web development company USA, we not only focus on developing new software with the latest features but also ensuring that the existing Rails apps are running seamlessly. Our support and maintenance services ensure that all technical glitches are resolved.",
      },
      {
        title: "RoR Testing",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Being a reliable and reputed Ruby on Rails web development USA company, we have on-board a dedicated team of quality analysts who perform rigorous testing procedures not just at the end of the development project but at every stage to ensure that the final product is bug-free.",
      },
      {
        title: "RoR e-Commerce Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "Are you planning to start your e-commerce store? Do it today with Ruby app development. With RoR, you get seamless navigation and your e-commerce store will be right there with the best. With Ruby on Rails app development, your e-commerce project can be completed really quickly.",
      },
      {
        title: "Ruby on Rails Migration",
        icon: '/images/android-app-porting-icn.png',
        text: "Migration from an older Ruby on Rails version to a new version offers smooth functioning to your existing software and also offers access to the latest features and technologies. Our dedicated and expert RoR developers help clients to migrate and upgrade their existing application.",
      },
      {
        title: "MVP Development",
        icon: '/images/android-app-consulting.png',
        text: "If you are planning to launch your RoR project within a short time, there are a lot of ready-made solutions that Ruby on Rails offers. These are known as gems. We make use of these already existing features to speed up the RoR development process, thus ensuring on-time project completion.",
      },
    ],
  },

  whyUs: {
    title: "Why do Businesses Hire us as their Ruby App Development Partner?",
    text: "DevApp Grid is a popular name in Ruby mobile development and Ruby web development USA. Several businesses from different industries hire us as their Ruby on Rails software development partner. Here are some of the reasons for it.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "We believe in complete transparency, honesty, and integrity in whatever we do. We communicate everything to our clients right from the initial cost of the project to the timeline. We don't believe in hiding anything from them.",
      },
      {
        title: "Cost Saving",
        icon:'/images/fixbg-icn-em.png',
        text: "According to the requirement and budget, we follow the most ideal RoR app development approach that helps businesses save money. At DevApp Grid, we complete all the projects within the given budget from the clients.",
      },
      {
        title: "Tailor-Made Solutions",
        icon:'/images/tailer-mad-icn.png',
        text: "At DevApp Grid, we understand that every business is different. We do not follow a one-size fits all approach. The needs of every business are different and so are our solutions. Our tailor-made ROR solutions help our clients to outperform their competition.",
      },
      {
        title: "Dedicated Team",
        icon:'/images/in-house-team.png',
        text: "At DevApp Grid, there are no freelancers or third-party agencies involved. We have a committed, dedicated and efficient in-house team of RoR developers, quality analysts, project managers, UI/UX designers, and many more.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const erpsoftwaredevelopment: ServicePage = {
  hero: {
    h1: "ERP Software Development Company USA",
    h2: "Streamline Your Business Operations",
    text: "DevApp Grid offers custom ERP software development services to USA-based businesses to manage and automate their time-consuming day-to-day activities for a more streamlined workflow. As a leading ERP software development company in USA, we design and build customized ERP solutions that align with your unique workflows, not force you to adapt to rigid, off-the-shelf systems. From finance and supply chain to HR and customer management, our solutions are engineered to scale with your business and deliver measurable efficiency improvements.",
    points: [
      "End-to-end ERP software development support",
      "Local Presence Across the USA",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Trusted Web, Software & Mobile App Development Company",
    text: "DevApp Grid is a leading Software, Web, & Mobile App Development Company with a vast area of experience in crafting stunning and end to end encrypted technology solutions. We offer excellent expertise of the industry followed by an exactly planned approach to elevate your growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  techStack: {
    title: "Technologies We Use to Build ERP Software",
    text: "We use cutting-edge, enterprise-grade technologies to build ERP solutions that ensure reliability, security, and long-term maintainability. No vendor lock-in and no over-engineered stacks, just get a user-friendly solution by partnering with us.",
    items: [
      "Ionic",
      "Laravel",
      "React Native",
      "PhoneGap",
      "Flutter",
      "Angular",
      "Xamarin",
      "Apache Cordova",
      "jQuery Mobile",
    ],
  },

  about: {
    title: "Custom ERP Software Development",
    paragraphs: [
      "We are a leading custom ERP software development company serving US businesses across logistics, supply chain, manufacturing, healthcare, retail, and more. We build ERP systems that replace disconnected tools, eliminate manual processes, and give leadership teams real-time visibility into operations.",
      "DevApp Grid is a trusted name in software solutions in the USA that prioritizes the safety and security of our clients, as we back every project with a signed NDA. Moreover, our certified USA-based development team ensures a fully transparent delivery process.",
      "Having comprehensive technical expertise and a business-first mindset, we ensure your ERP investment drives real value by streamlining operations, reducing costs, and staying competitive in a dynamic market.",
    ],
    image: "/images/app-idea-devapp.jpg",
    imageAlt: "Custom ERP software development company USA",
  },

  whyChoose: {
    title: "ERP Built for the Way Your Business Actually Works",
    text: "No two businesses operate the same way, and a one-size-fits-all ERP creates more problems than it solves. At DevApp Grid, every custom ERP software development engagement starts with listening. We take the time to understand how your teams work, where the friction is, and what \u2018better\u2019 actually looks like for your organization. For US-based companies that need to scale quickly without adding headcount, we also offer an IT staff augmentation model, giving you direct access to experienced ERP developers who work as an extension of your in-house team. Whether you need end-to-end ERP development or extra hands on a specific phase, we match the model to your needs. The goal is always the same: a system your team uses every day that makes your business measurably easier to run.",
    image: "",
    imageAlt: "",
  },

  services: {
    title: "ERP Software Development Services We Offer",
    text: "From full-scale custom ERP software development to targeted module development and legacy upgrades, here\u2019s how we help US businesses take control of their operations.",
    cards: [
      {
        title: "Custom ERP Software Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Not every business fits into an off-the-shelf ERP. We build custom ERP systems from the ground up, designed around your specific workflows, data structures, and business logic. Whether you need end-to-end enterprise resource planning or targeted module development, our team delivers a system that works exactly the way your business does. You get full ownership, zero licensing fees, and a solution that grows with you.",
      },
      {
        title: "ERP Consulting Services",
        icon: '/images/android-app-consulting.png',
        text: "Not sure where to start or whether you even need ERP software development services? Our consultants work with your leadership team to map your current operations, identify inefficiencies, and recommend the right path forward. We help you evaluate build vs. buy decisions, define your feature roadmap, and create a business case that your board or investors will understand. No pressure, just honest, experienced guidance.",
      },
      {
        title: "ERP Integration Services",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Your ERP should work seamlessly with the tools your team already uses: accounting software, CRMs, e-commerce platforms, payment gateways, shipping systems, and more. We design and build robust API integrations that connect your ERP to both modern platforms and legacy systems. The result is a single, unified data environment: no more duplicate entries, no more siloed reports, no more manual syncing.",
      },
      {
        title: "ERP Module Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "Sometimes you don\u2019t need a full ERP rebuild, just better tools for specific departments. We build standalone or add-on modules for finance, HR, inventory, procurement, production, project management, and more. Each module integrates cleanly with your existing systems and can be expanded over time as your needs grow. This is a practical way to modernize incrementally without disrupting day-to-day operations.",
      },
      {
        title: "ERP Testing & Quality Assurance",
        icon: '/images/android-app-porting-icn.png',
        text: "Before your ERP goes live, every feature gets tested under real-world conditions. Our QA team runs functional testing, performance testing, security audits, and user acceptance testing to make sure nothing slips through. We also help set up automated testing pipelines so future updates can be deployed with confidence. Going live is only safe when you know exactly how the system behaves under pressure.",
      },
      {
        title: "ERP Migration & Upgrade",
        icon: '/images/android-app-consulting.png',
        text: "Running an outdated ERP? Still on spreadsheets or fragmented tools? We help US businesses migrate from legacy platforms to modern, cloud-ready ERP systems, with zero data loss and minimal downtime. Our migration process includes full data mapping, validation, and testing before anything goes live. We also handle upgrades for businesses already on a platform but running outdated versions that are holding them back.",
      },
      {
        title: "Cloud ERP Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Cloud-based ERP gives your team real-time access to business data from anywhere, on any device. We build cloud-native ERP solutions on platforms like AWS, Microsoft Azure, and Google Cloud, designed for high availability, automatic scaling, and strong security. Whether you\u2019re a fully remote team or managing multiple US locations, a cloud ERP removes the infrastructure burden and keeps everyone working from the same data.",
      },
      {
        title: "ERP Support & Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "An ERP system isn\u2019t a one-time project; it\u2019s a long-term business asset. We offer ongoing support and maintenance packages to keep your system running at peak performance. This includes bug fixes, performance monitoring, security patches, user training, and feature enhancements as your business evolves. Our US-aligned support team is available to respond quickly, so your operations are never held up by a technical issue.",
      },
      {
        title: "Industry-Specific ERP Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Generic ERP platforms often miss the mark for specialized industries. As a leading ERP software development company in USA, we build ERP solutions tailored to the unique workflows of healthcare, manufacturing, logistics, retail, construction, and more. If your industry has compliance requirements, specialized reporting needs, or uncommon workflows, we know how to address them. The result is an ERP that speaks the language of your industry, not just generic enterprise software.",
      },
      {
        title: "Migration from SAP & Oracle ERP Systems",
        icon: '/images/app-iIntegration-icn.png',
        text: "Moving away from legacy platforms like SAP ERP or Oracle ERP requires careful planning, zero data loss, and minimal operational disruption. We help businesses transition from complex, high-cost ERP ecosystems to modern, flexible solutions tailored to their workflows. Our team handles full data mapping, module-level migration, integration rebuilding, and user transition, ensuring business continuity at every stage.",
      },
    ],
  },

  whyUs: {
    title: "Why US-Based Businesses Choose DevApp Grid for ERP Software Development",
    cards: [
      {
        title: "Signed NDA from Day One",
        icon:'/images/data-protection-icn.png',
        text: "We protect your business ideas, processes, and data before any conversation begins. Every engagement starts with a formal NDA, giving you the confidence to share the full picture of your operations without risk.",
      },
      {
        title: "Agile Process & Flexible Engagement Models",
        icon:'/images/easy-commution-icn.png',
        text: "Choose the model that fits your situation: fixed cost, hourly, or a dedicated ERP development team. Our agile process keeps you updated at every sprint, so you always know exactly where the project stands.",
      },
      {
        title: "ERP Specialists, Not Generalists",
        icon:'/images/cost-effective-icn.png',
        text: "Our team includes certified developers with deep experience across ERP modules: finance, HR, inventory, procurement, production, and more. As a trusted custom ERP software development company, we have built systems for manufacturers, healthcare organizations, logistics companies, and other complex industries.",
      },
      {
        title: "Quality-First Delivery",
        icon:'/images/on-time-icn.png',
        text: "Every feature goes through structured QA (functional testing, performance testing, and security audits) before it reaches you. We don\u2019t ship until we\u2019re confident it works the way it should in real-world conditions.",
      },
      {
        title: "US-Based Project Communication",
        icon:'/images/custom-dp-icn.png',
        text: "Your project is managed by a US-aligned team that communicates in your time zone, speaks your business language, and understands the compliance and operational context US companies deal with every day.",
      },
      {
        title: "Full-Cycle ERP Development",
        icon:'/images/dedicated-teams.png',
        text: "From initial consulting and system design through development, deployment, and ongoing support, we handle the entire ERP lifecycle. You don\u2019t need to manage multiple vendors or stitch together different partners for different phases.",
      },
      {
        title: "IT Staff Augmentation",
        icon:'/images/quality-first-icn.png',
        text: "Need to extend your internal team with experienced ERP developers? Our staff augmentation model gives you skilled professionals who integrate directly into your workflow, with no long-term hiring commitment required.",
      },
      {
        title: "Post-Launch Support & Maintenance",
        icon:'/images/letdiscuss-icon.png.webp',
        text: "Our relationship doesn\u2019t end at deployment. As a trusted ERP software development company in USA, we provide ongoing maintenance, performance monitoring, security updates, and feature improvements so your ERP keeps delivering value as your business grows and changes.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const devopsdevelopment: ServicePage = {
  hero: {
    h1: "DevOps Development",
    h2: "We Design, Build and Deliver High-Performing DevOps Solutions.",
    text: "DevApp Grid is a leading DevOps development company helping businesses streamline the complete software development and deployment lifecycle. Our DevOps experts automate essential workflows, optimize development processes, and ensure seamless collaboration between development and operations teams. From code integration and automated testing to cloud deployment and production management, we help businesses deliver reliable software faster and more efficiently. Our experienced developers and DevOps professionals work closely with your technical and business teams to implement strategies that improve software performance, strengthen IT security, optimize infrastructure, and create scalable, result-driven solutions that support your business goals.",
    points: [
      "Industry-Specific Dedicated DevOps Developers",
      "Customized DevOps Solutions at Competitive Pricing",
      "Risk-Free Trial for 1 Week",
      "Flexible Engagement Models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Mobile, Software and DevOps Development Company",
    text: "Experience modern, scalable, and secure technology solutions with DevApp Grid. As a development company specializing in mobile applications, software, and DevOps solutions, we combine technical expertise with a structured development approach to help businesses improve operations, accelerate delivery, and achieve long-term digital growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Focused Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "DevOps Development Services",
    paragraphs: [
      "DevOps is a modern software development approach that brings development and operations teams together to streamline the entire application lifecycle. By automating infrastructure, deployment workflows, testing, and monitoring, DevOps helps businesses improve productivity, reliability, collaboration, and time to market. At DevApp Grid, we use DevOps practices to create a continuous cycle of planning, development, testing, deployment, monitoring, and improvement that helps our clients deliver better digital experiences.",
    ],
    image: "/images/devOps-dev-right.jpg",
    imageAlt: "DevOps development company USA",
  },

  benefits: {
    title: "Process We Follow to Build DevOps Solutions",
    text: "At DevApp Grid, we follow a structured and transparent DevOps development process designed to deliver reliable, scalable, and secure solutions. Our team combines development expertise with operational best practices to improve collaboration, automate repetitive tasks, and maintain quality throughout the project lifecycle. Our process includes the following stages:",
    points: [
      "We begin by understanding your business goals, technical requirements, project scope, and infrastructure needs to create a clear DevOps roadmap.",
      "We assign experienced DevOps professionals who select the right tools, technologies, architecture, and deployment strategy for your project.",
      "Once the solution is deployed, we monitor its performance and collect regular feedback to continuously improve the environment.",
      "Our quality assurance team performs automated and manual testing to identify bugs, performance issues, security risks, and deployment errors.",
      "We analyze infrastructure, workflows, application requirements, and technical feasibility before implementing the recommended DevOps solution.",
    ],
  },

  process: {
    title: "Our DevOps Design and Development Approach",
    text: "DevApp Grid follows a practical and scalable DevOps approach focused on automation, collaboration, security, performance, and continuous delivery. Our experienced team works closely with clients to build efficient development and deployment environments that support long-term business growth. Here is how our DevOps development process works:",
    steps: [
      {
        title: "Requirements Gathering",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business objectives, application requirements, infrastructure, security needs, and deployment goals. This helps us create a clear and effective DevOps strategy.",
      },
      {
        title: "Infrastructure Planning",
        icon: '/svg/proces-icon-2.svg',
        text: "Our DevOps specialists design the required infrastructure and select appropriate cloud platforms, deployment environments, automation tools, monitoring solutions, and security practices based on the project requirements.",
      },
      {
        title: "Automation & Development",
        icon: '/svg/proces-icon-3.svg',
        text: "We implement automated development, testing, integration, and deployment workflows. CI/CD pipelines help development teams deliver code faster while maintaining consistency, reliability, and quality across environments.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-4.svg',
        text: "Our quality assurance process validates application functionality, infrastructure stability, security, performance, and deployment workflows. Automated testing and continuous validation help ensure every release meets the required standards.",
      },
      {
        title: "Deploy Software Product",
        icon: '/svg/proces-icon-5.svg',
        text: "After successful testing and validation, we deploy the application using reliable and automated release workflows. Our deployment process is designed to minimize downtime and provide a smooth transition into the production environment.",
      },
      {
        title: "Monitoring & Continuous Improvement",
        icon: '/svg/proces-icon-6.svg',
        text: "After deployment, we continuously monitor application performance, infrastructure health, security, and availability. DevApp Grid provides ongoing updates, optimization, troubleshooting, and support to keep your DevOps environment reliable and efficient.",
      },
    ],
  },

  services: {
    title: "DevOps Development Services from DevApp Grid",
    text: "DevApp Grid provides end-to-end DevOps development services designed to improve software delivery, automate workflows, strengthen infrastructure, and support long-term application performance. Our team follows modern development and operational practices to deliver secure, scalable, and reliable solutions.",
    appTypes: [
      "We develop user-friendly applications and websites optimized for browsers, desktops, tablets, and mobile devices.",
      "Our developers follow modern coding practices, security standards, testing procedures, and quality-focused development processes to ensure reliable project delivery.",
      "Our clients receive transparent project communication, regular progress updates, and dedicated technical support throughout the development lifecycle.",
      "You get a dedicated account manager and technical team for real-time maintenance, monitoring, troubleshooting, and support throughout the project.",
      "Our DevOps solutions support seamless integration with third-party services, APIs, cloud platforms, databases, and existing application environments.",
    ],
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our team creates intuitive and responsive UI/UX experiences that align with business goals and user expectations. We focus on usability, performance, accessibility, and consistency across platforms.",
      },
      {
        title: "App Integration",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid integrates applications with third-party APIs, cloud services, payment systems, communication platforms, databases, and other business tools to create a connected and efficient technology ecosystem.",
      },
      {
        title: "App Testing",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Our QA team performs comprehensive functional, performance, security, compatibility, and deployment testing to identify issues before applications reach production. Continuous testing helps maintain stable and reliable releases.",
      },
      {
        title: "Development Services",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid combines modern development practices with DevOps automation to build scalable and maintainable applications. Our approach improves collaboration between development and operations while supporting faster and more reliable software delivery.",
      },
      {
        title: "Support & Maintenance",
        icon: '/images/android-app-porting-icn.png',
        text: "DevApp Grid provides ongoing technical support and maintenance after deployment. Our team monitors applications, resolves issues, applies security updates, improves performance, and helps keep your technology environment reliable.",
      },
      {
        title: "App Upgrade",
        icon: '/images/android-app-consulting.png',
        text: "We continuously improve applications with new features, technology upgrades, security enhancements, performance optimizations, and compatibility updates. Regular upgrades help applications remain secure, stable, and aligned with changing business requirements.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With DevApp Grid",
    text: "DevApp Grid helps businesses build and manage reliable DevOps environments using modern technologies, automation, cloud infrastructure, and continuous delivery practices. Our focus on quality, transparency, security, and long-term support helps businesses build technology that is ready to scale.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "We maintain clear communication throughout every project. From development progress and infrastructure decisions to timelines and deliverables, clients receive clear information so they can make confident decisions.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "Our dedicated professionals work closely with your team to understand project goals, resolve technical challenges, improve workflows, and maintain consistent development standards throughout the engagement.",
      },
      {
        title: "Client Satisfaction",
        icon:'/images/bqd-icn.png.webp',
        text: "Client satisfaction is at the center of our development process. We listen carefully to business requirements, provide practical technical recommendations, and build scalable solutions that can support both current needs and future growth.",
      },
      {
        title: "Flexible and Transparent Pricing",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid provides clear and transparent project estimates based on the required features, technology, resources, infrastructure, and development scope. Our goal is to provide cost-effective solutions without compromising quality, security, scalability, or performance.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const chatbot: ServicePage = {
  hero: {
    h1: "Chatbot Development",
    h2: "Enhance User Engagement with Intelligent Chatbots",
    text: "DevApp Grid designs, develops, and delivers intelligent chatbot solutions that make customer interactions faster, smarter, and more engaging. Our chatbot development services help businesses automate conversations, improve customer support, generate leads, and streamline everyday operations. We build AI-powered text and voice chatbots that provide natural, responsive, and personalized experiences across web and mobile platforms.",
    points: [
      "AI Chatbots for HR & Internal Operations",
      "Customer Support & Service Chatbots",
      "Sales & Lead Generation Chatbots",
      "Chatbots for Agents, Partners & Distributors",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Web, Mobile & Software Development Company",
    text: "DevApp Grid is a trusted Software, Web, and Mobile App Development Company focused on creating modern, secure, and scalable technology solutions. Our experienced team combines industry knowledge with a structured development approach to build digital products designed to support long-term business growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "What is Chatbot?",
    paragraphs: [
      "A chatbot is a software application created to simulate human-like conversations and help users find information, complete tasks, and receive support online. Our DevApp Grid chatbot development solutions work as intelligent virtual assistants that communicate with users through text messages, instant messaging applications, websites, and mobile platforms.",
      "These intelligent assistants can provide useful recommendations, answer common questions, and guide users through different processes. With our chatbot development services, businesses can connect with their customers across popular platforms such as mobile applications, websites, WhatsApp, and Facebook Messenger.",
    ],
    image: "/images/chatbot-dev-et.jpg",
    imageAlt: "What is chatbot",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid for Chatbot Development?",
    text: "At DevApp Grid, we provide complete chatbot development solutions designed to transform the way businesses communicate with prospects and customers while making everyday interactions faster and more efficient. As an experienced chatbot development company, we build intelligent and scalable chatbot solutions for a wide range of industries, including entertainment, e-commerce, delivery services, customer support, and healthcare. Our skilled developers create intelligent chatbots and automated assistants that help businesses improve customer communication and deliver more engaging digital experiences. DevApp Grid also develops automated support systems and interactive chatbot experiences tailored to specific business goals. Our team has extensive experience with chatbot technologies and can build solutions across platforms such as Microsoft, Facebook, Slack, Telegram, Oracle, and others. From conversation design and rule-based systems to AI-powered chatbot development, we provide a complete development approach based on your requirements. Whether you need conversational bots, customer service chatbots, IVR chatbots, messaging bots, virtual assistants, or other automated solutions, DevApp Grid can create a chatbot experience tailored to your business objectives and audience.",
    image: "",
    imageAlt: "",
  },

  benefits: {
    title: "Benefits of Choosing Chatbot Application Development",
    text: "DevApp Grid chatbot solutions give businesses and entrepreneurs a practical way to connect with their customers through automated communication. Our intelligent chatbot systems can use artificial intelligence to understand users, provide helpful responses, and support conversations across digital channels. With reliable automation and consistent communication, chatbots can help businesses improve customer engagement and streamline everyday interactions.",
    points: [
      "A dedicated development resource that provides greater control, visibility, and support throughout every stage of your project",
      "Improved supply chain coordination and automated generation of important purchase orders",
      "Chatbots can reduce operational costs while remaining easy to scale as adoption grows",
      "Strong privacy practices, streamlined workflows, and support for automated transactions",
      "Personalized interactions that help strengthen customer loyalty and improve retention",
      "Helps ecommerce businesses track incoming shipments while providing timely inventory updates and reports",
      "Enables businesses to scale chatbot capabilities quickly as user demand increases",
      "Provides a simple and user-friendly interface for seamless interaction",
      "Supports automated actions that can improve efficiency across multiple business operations",
      "Helps enhance digital marketing efforts and create better engagement opportunities for users",
      "DevApp Grid chatbot solutions provide clear conversation flows that make interactions easier to understand and navigate",
      "Natural and friendly communication helps create more effective interactions with users",
      "DevApp Grid helps businesses improve their mobile marketing efforts and create stronger results through intelligent digital interactions",
    ],
  },

  services: {
    title: "Our Chatbot Development Services",
    text: "DevApp Grid provides intelligent and scalable chatbot web and mobile app solutions that can be integrated across diverse industries such as e-commerce, customer support, entertainment, delivery services, or healthcare.",
    appTypes: [
      "Implementation of proven tools and development practices to build intuitive, reliable, and scalable chatbots",
      "Designed to simplify and streamline everyday business processes",
      "High-quality chatbot solutions delivered at competitive and transparent rates",
      "Customized chatbots designed around your core business processes for smooth and efficient operations",
      "Data-driven chatbot solutions that support smarter business decisions",
      "Intelligent conversation flows designed to create natural and engaging user experiences",
    ],
    cards: [
      {
        title: "Conversation Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "We combine conversational interfaces with familiar UI elements such as buttons, menus, and images to create chatbot experiences that feel natural, intuitive, and easy to navigate.",
      },
      {
        title: "Processing Pipeline",
        icon: '/images/android-app-consulting.png',
        text: "Our chatbot developers use an optimized preprocessing pipeline to improve response accuracy and reduce common language-processing errors through techniques such as dependency parsing, lemmatization, and part-of-speech analysis.",
      },
      {
        title: "Deployment & Integration",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "After the chatbot is prepared and tested, our developers can deploy it using cloud or on-premise infrastructure and integrate it with microservices or REST-based architectures for reliable performance and minimal downtime.",
      },
      {
        title: "Chatbot Architecture",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid develops chatbot architectures for both internal teams and customer-facing applications, selecting the right frameworks, APIs, integrations, and plugins for each specific business use case.",
      },
      {
        title: "Natural Language Processing",
        icon: '/images/android-app-porting-icn.png',
        text: "We use NLU and NLP technologies to understand user messages and identify important elements such as intents, actions, entities, and conversational context so that relevant responses can be generated.",
      },
      {
        title: "Chatbot Consultancy",
        icon: '/images/android-app-consulting.png',
        text: "If you have questions about chatbot strategy, design, or development, DevApp Grid can help you plan the right solution. Our team provides practical guidance to help businesses build effective and scalable chatbot experiences.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With Us",
    text: "Businesses across different industries choose to work with DevApp Grid because of our commitment to building reliable, user-focused, and results-driven digital products. Our development approach focuses on quality, collaboration, and solutions that are aligned with each client's business objectives.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "DevApp Grid follows a transparent development process where clients remain informed and involved throughout the project. Progress, milestones, and important project details are communicated regularly, with a clear approach designed to avoid unexpected surprises.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "Our dedicated development professionals focus on your project goals and work closely with your team to create practical, high-quality solutions. Their focused approach helps maintain consistency and attention throughout the development process.",
      },
      {
        title: "Client Satisfaction",
        icon:'/images/bqd-icn.png.webp',
        text: "At DevApp Grid, client satisfaction is a key part of our development approach. We use modern technologies and reliable frameworks to create secure, scalable, user-friendly, and business-focused solutions that match your specific requirements.",
      },
      {
        title: "Fixed Cost",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid follows a clear pricing and project estimation process so you understand the expected costs before development begins. We focus on transparent planning to help prevent unexpected expenses during the project lifecycle.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const iot: ServicePage = {
  hero: {
    h1: "IoT App Development Company USA",
    h2: "We Design, Build and Deliver High-Performance IoT Applications.",
    text: "IoT is transforming the way businesses operate by connecting devices, systems, and users through intelligent technology. The innovative solutions developed by DevApp Grid help businesses simplify operations, improve efficiency, and create smarter customer experiences. Our team of experienced and skilled IoT developers works closely with you to build secure, scalable, and reliable solutions tailored to your unique business needs.",
    points: [
      "IoT Maintenance Services",
      "Connectivity With Wearable Devices",
      "Custom IoT App Development",
      "IoT Implementation & Support",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Embrace the Future with DevApp Grid IoT App Development",
    text: "Welcome to DevApp Grid, a modern Software, Web, & Mobile App Development Company focused on creating secure, scalable and innovative technology solutions. With industry-focused expertise, thoughtful planning and a commitment to quality, we help businesses turn ideas into powerful digital products. Explore the possibilities of IoT App Development with DevApp Grid and build smarter connected experiences for your customers and operations.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "What is Internet of Things?",
    paragraphs: [
      "Internet of Things, commonly known as IoT, refers to a connected network of physical devices, smart appliances, vehicles and other everyday objects equipped with sensors, software and connectivity technologies. In this way, our Internet of Things IoT App Development Company enables connected devices to communicate, exchange information and work together efficiently. Every connected object can be uniquely identified through its embedded technology and can seamlessly operate within existing internet infrastructure.",
      "IoT applications make it possible to monitor, manage and remotely control connected devices across integrated networks, opening new opportunities for businesses and industries. By connecting sensors, software and intelligent systems, IoT helps improve operational accuracy, productivity and cost efficiency while reducing the need for manual intervention. Combined with advanced technologies, IoT supports solutions such as smart homes, smart cities, intelligent transportation, connected healthcare and modern industrial systems.",
    ],
    image: "/images/iot-internet-right.jpg",
    imageAlt: "What is Internet of Things",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid to Build IoT Applications?",
    text: "DevApp Grid is recognized for delivering reliable and customized IoT solutions designed around the unique requirements of businesses across different industries. With practical experience in connected technologies and modern application development, our team helps businesses create a clear roadmap for adopting IoT and transforming everyday operations into smarter digital experiences. As an experienced Internet of Things IoT App Development Company, DevApp Grid provides IoT architecture development, application testing, module development, integration, support and maintenance as part of complete IoT development solutions. Our IoT solutions help businesses take advantage of connected technology through scalable, secure and efficient systems. At DevApp Grid, we combine technical expertise with business objectives to create connected solutions that improve visibility, streamline workflows and help organizations build stronger connections between their people, systems, machines and devices. Whether your goal is to increase productivity, introduce new revenue opportunities, improve customer experiences or modernize service operations, DevApp Grid delivers IoT services designed to support long-term growth and measurable business results.",
    image: "",
    imageAlt: "",
  },

  benefits: {
    title: "IoT App Development Delivers Powerful Business Benefits",
    points: [
      "Real-time predictive analytics for actionable business insights",
      "Smart capabilities integrated into connected products and devices",
      "Automated data cleansing, reporting and visualization",
      "Advanced support for big data analysis",
      "Seamless connection between physical devices and digital platforms",
      "Cloud-based data querying, visualization and management",
      "Secure and reliable two-way communication between connected devices and cloud platforms",
      "Streamlined integration of devices across business environments",
      "Innovative IoT solutions for smart buildings, connected spaces and smart homes",
      "Centralized management of device identities, lifecycle status and metadata",
      "End-to-end product and solution design support",
      "Firmware, PCB and connected hardware development support",
      "Detailed analysis of data patterns and system performance",
      "Accurate evaluation of different data models",
      "Dynamic delivery of important IoT events and data to applications and workflows",
      "Real-time processing of incoming data with filtering, event aggregation and correlation",
      "Improved business value through informed decisions and optimized device usage",
      "Wearable technology solutions powered by innovative Internet of Things app development",
    ],
  },

  services: {
    title: "Services in IoT",
    text: "Building IoT applications requires specialized knowledge across connected devices, cloud platforms, APIs, security and data management. Our experienced IoT developers create reliable solutions tailored to your business needs. Hire our experts now!",
    appTypes: [
      "IoT Consulting Services",
      "IoT Application Security Consulting",
      "Custom IoT App Development Solutions",
      "Cloud Platform Solutions for IoT",
      "Connectivity with Smart and Wearable Devices",
      "IoT Support, Maintenance and Implementation Services",
      "IoT Gateway Development",
      "Voice-Enabled IoT Solutions",
      "API Integration and Backend Development",
      "Application Solutions for Connected IoT Devices",
      "Advanced IoT Solutions with Scalable Architecture",
    ],
    cards: [
      {
        title: "Fast and Smooth User Experience",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid builds responsive IoT applications designed for fast performance, smooth navigation and efficient interactions, helping businesses deliver reliable digital experiences across connected devices.",
      },
      {
        title: "Secure Source Code",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid follows strong development and testing practices to protect your IoT application's source code, data and intellectual property while ensuring a dependable final product.",
      },
      {
        title: "IoT Software Security",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Our IoT development process emphasizes application security, data protection and thorough quality testing to help identify vulnerabilities early and deliver dependable connected solutions.",
      },
      {
        title: "Scalability and Security",
        icon: '/images/app-iIntegration-icn.png',
        text: "As an experienced IoT development company, DevApp Grid uses secure architectures, data protection practices and scalable technologies to help your connected applications grow with your business.",
      },
      {
        title: "Development from Scratch",
        icon: '/images/android-app-porting-icn.png',
        text: "From UI/UX design and application development to integration, deployment and ongoing maintenance, DevApp Grid provides end-to-end internet of things app development services.",
      },
      {
        title: "Dedicated Account Manager",
        icon: '/images/android-app-consulting.png',
        text: "To keep communication simple and efficient, DevApp Grid provides a dedicated Account Manager as your single point of contact throughout the IoT development lifecycle.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With Us",
    text: "We are strategists, innovators and dedicated technology professionals focused on creating practical, scalable and forward-thinking IoT solutions. Our team combines technical expertise with a commitment to delivering meaningful results that help businesses move forward.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "DevApp Grid keeps communication clear throughout every stage of the project, sharing progress, milestones and important updates while welcoming your feedback. Your ideas, business information and project details are handled with care and confidentiality.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides dedicated app development professionals who stay focused on your project goals, technical requirements and long-term vision. Our team works closely with you to deliver consistent progress and dependable results.",
      },
      {
        title: "Client Satisfaction",
        icon:'/images/bqd-icn.png.webp',
        text: "At DevApp Grid, client satisfaction is central to our approach. We use modern technologies, development practices and scalable architectures to create secure, intuitive and business-focused solutions aligned with your requirements.",
      },
      {
        title: "Fixed Cost",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid follows a clear and transparent pricing approach. Once the scope, requirements and project cost are agreed upon, you can move forward with confidence without unexpected charges during development.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const laraveldevelopment: ServicePage = {
  hero: {
    h1: "Laravel Development Company in USA",
    h2: "We Transform Innovative Ideas into Powerful and Scalable Laravel Applications.",
    text: "DevApp Grid is a Laravel development company in USA delivering secure, scalable, and customized Laravel web and application solutions for businesses across diverse industries. Our experienced Laravel developers create high-performance digital products tailored to your business objectives, helping you build a strong presence in today\u2019s competitive market. With expertise across modern Laravel technologies and development practices, we deliver reliable solutions designed for long-term growth, seamless performance, and an excellent user experience.",
    points: [
      "Experienced Developers for Diverse Industries",
      "Customized Laravel Solutions at Competitive Prices",
      "Provide Risk-Free Trial for 1 Week",
      "Flexible Hiring and Engagement Models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Leading Mobile, Web, Software and Laravel Development Company",
    text: "DevApp Grid delivers modern technology solutions designed around business needs. Our team combines strategic planning, creative design, and robust development practices to build secure, scalable, and user-focused mobile, web, software, and Laravel applications that support long-term digital growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Focused Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Why Choose DevApp Grid for Laravel Development",
    paragraphs: [
      "DevApp Grid is a trusted Laravel development company delivering scalable, secure, and high-performance web solutions for businesses across different industries. We combine thoughtful strategy, modern development practices, and creative problem-solving to build Laravel applications that support real business goals. From the initial concept and technical planning to development, testing, and deployment, our team stays involved throughout the entire development lifecycle. We focus on creating reliable digital products that are easy to use, maintain, and scale as your business grows.",
    ],
    image: "/images/laravel-right.jpg",
    imageAlt: "DevApp Grid Laravel development solutions",
  },

  benefits: {
    title: "Process We Follow for Laravel Development",
    points: [
      "We begin by understanding your business goals, project requirements, target audience, and technical expectations to establish a clear development direction.",
      "Our team evaluates the project scope, technical requirements, and development priorities to create a practical and transparent execution strategy.",
      "Experienced developers and quality analysts work together to build a stable, secure, responsive, and user-friendly Laravel application.",
      "We continuously review the implementation, monitor project progress, and provide regular updates to maintain transparency throughout development.",
      "Once development and testing are complete, we prepare the application for a smooth deployment and provide the required support for a successful launch.",
    ],
  },

  process: {
    title: "Our Proven Laravel Design and Development Approach",
    text: "DevApp Grid follows a structured Laravel design and development methodology focused on performance, usability, security, and long-term scalability. Every project is planned carefully to transform business requirements into a dependable digital solution.",
    steps: [
      {
        title: "Understanding the Requirements",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business objectives, functional requirements, target users, and technical expectations to establish a clear foundation for the Laravel project.",
      },
      {
        title: "Research and Analysis",
        icon: '/svg/proces-icon-2.svg',
        text: "Our team conducts detailed research and technical analysis to understand the project environment, evaluate feasibility, identify potential challenges, and determine the most effective development approach.",
      },
      {
        title: "Meticulous Planning",
        icon: '/svg/proces-icon-3.svg',
        text: "After the analysis phase, we create a detailed roadmap covering project milestones, resources, technology choices, estimated timelines, and development priorities for efficient execution.",
      },
      {
        title: "Design and Development",
        icon: '/svg/proces-icon-4.svg',
        text: "Our Laravel developers and UI/UX specialists work together to create an intuitive interface and a responsive application with clean architecture, reliable functionality, and scalable performance.",
      },
      {
        title: "Testing",
        icon: '/svg/proces-icon-5.svg',
        text: "Our quality assurance team thoroughly tests the application across functionality, performance, responsiveness, compatibility, security, and usability to identify and resolve issues before launch.",
      },
      {
        title: "Delivery",
        icon: '/svg/proces-icon-6.svg',
        text: "After final quality checks, we prepare the Laravel application for deployment and deliver the completed solution with the necessary project files and documentation for a smooth launch.",
      },
    ],
  },

  services: {
    title: "End-to-End Laravel Development Services by DevApp Grid",
    text: "DevApp Grid provides comprehensive Laravel development services designed to help businesses build, modernize, and scale high-performing web applications. Our services cover everything from custom development and migration to integrations, customization, and ongoing support.",
    appTypes: [
      "Custom Laravel web development",
      "Laravel module development",
      "Laravel portal development",
      "Laravel package development",
      "Laravel theme design and integration",
      "Laravel migration and upgrades",
      "RESTful API development",
      "Laravel extension development",
      "Laravel cloud integration",
      "Third-party API integration",
      "Laravel application customization",
      "Laravel consulting and technical guidance",
    ],
    cards: [
      {
        title: "Custom Laravel App Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "We build custom Laravel applications around your business processes and goals, delivering scalable solutions with the functionality, performance, and flexibility required for long-term growth.",
      },
      {
        title: "Laravel Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid provides ongoing Laravel maintenance and technical support to keep applications secure, stable, updated, and performing efficiently. We help identify issues early and keep your digital product running smoothly.",
      },
      {
        title: "Laravel Enterprise Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "We develop enterprise-grade Laravel applications designed to handle complex workflows, large user bases, integrations, and demanding business requirements while maintaining performance and scalability.",
      },
      {
        title: "Laravel Data Migration",
        icon: '/images/app-iIntegration-icn.png',
        text: "Our Laravel migration services help businesses move applications and databases between platforms or upgrade existing Laravel versions while focusing on data integrity, compatibility, performance, and minimal disruption.",
      },
      {
        title: "Laravel Theme Design and Integration",
        icon: '/images/android-app-porting-icn.png',
        text: "We create engaging Laravel themes with responsive layouts and user-focused interfaces. Our design and integration approach helps deliver a consistent experience across devices while supporting usability and conversion goals.",
      },
      {
        title: "Laravel Module Development",
        icon: '/images/android-app-consulting.png',
        text: "Our developers create modular Laravel components that simplify application management and support future expansion. Each module is built with maintainability, security, performance, and seamless integration in mind.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose DevApp Grid for Laravel Development?",
    text: "Businesses choose DevApp Grid for Laravel development because we combine technical expertise, transparent communication, flexible engagement models, and a strong focus on delivering dependable digital solutions.",
    cards: [
      {
        title: "Flexible Hiring Models",
        icon:'/images/flexibility-icn.png',
        text: "Choose an engagement model that fits your project requirements, whether you need dedicated Laravel developers, part-time support, full-time development, or flexible hourly assistance.",
      },
      {
        title: "Cost-Effective Solutions",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid focuses on delivering high-quality Laravel solutions within practical budgets. Our transparent development approach helps clients understand project costs and avoid unexpected expenses.",
      },
      {
        title: "On-Time Delivery",
        icon:'/images/him-icn.png.webp',
        text: "We establish clear project milestones and timelines before development begins. Our team follows a structured workflow to keep development on track and deliver projects according to agreed schedules.",
      },
      {
        title: "Experienced Laravel Development Team",
        icon:'/images/in-house-team.png',
        text: "Our Laravel specialists bring practical development expertise to every project. We focus on writing maintainable code, implementing reliable functionality, and creating solutions that can evolve with your business.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hireandroidappdevelopers: ServicePage = {
  hero: {
    h1: "Hire Android App Developers",
    h2: "Build High-Performance Android Apps with Expert Developers",
    text: "With mobile technology becoming an essential part of everyday business, having a reliable Android application can help your brand stay competitive and reach a wider audience. Whether you are launching a new digital product or enhancing an existing platform, our dedicated Android developers can build scalable and engaging solutions tailored to your business goals. At DevApp Grid, we use modern tools, frameworks, and development methodologies to create high-performing Android applications for businesses of all sizes. Our team provides end-to-end Android app development services, from initial planning and UI implementation to development, testing, deployment, and ongoing support for clients worldwide.",
    points: [
      "Transparent Pricing With No Unexpected Charges",
      "Dedicated Android Developers for Your Industry",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Android App Development Company in the USA",
    text: "DevApp Grid is a trusted mobile app development partner helping businesses create modern Android applications. Our experienced Android developers focus on building solutions that are stable, scalable, secure, user-friendly, and aligned with the evolving needs of your business.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Hire Dedicated Mobile App Developers from DevApp Grid",
    paragraphs: [
      "Have a unique Android application concept that you want to turn into a successful digital product? Hire dedicated Android developers from DevApp Grid and transform your vision into a reliable, high-performing application. Our experienced developers work closely with your team to deliver your project efficiently and according to your business objectives.",
      "When you choose dedicated Android developers from DevApp Grid, you gain access to experienced professionals who work with modern development tools, frameworks, and technologies. Our team focuses on creating applications that are scalable, secure, responsive, and easy to maintain.",
      "Our dedicated mobile app developers work with technologies and programming languages including Java, Kotlin, C++, C#, Python, and more. Hire Android developers in the USA from DevApp Grid to build well-structured, efficient, and high-quality applications tailored to your requirements.",
    ],
    image: "/images/decicated-android-right.jpg",
    imageAlt: "Hire dedicated mobile app developers from DevApp Grid",
  },

  hiring: {
    title: "Hire Dedicated Developers from Our In-House Team",
    text: "DevApp Grid provides flexible engagement options for custom software, web, and mobile application development, including Full-time, Hourly, and Project-based models. These options allow businesses to choose the right development setup according to their project scope, budget, and resource needs.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", 
        rows: [
          { label: "Working Hours:", value: "160 Hours/Month" },
          { label: "Communication:", value: "MS Teams / Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers" },
          { label: "Minimum Hiring Period:", value: "1 Month" },
          { label: "Starting Time:", value: "1 Day" },
          { label: "Project Tracking:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", 
        rows: [
          { label: "Duration:", value: "Hourly Tasks" },
          { label: "Communication:", value: "Email" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance & Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Minimum Hiring Period:", value: "2 Weeks" },
          { label: "Starting Time:", value: "2 to 3 Days" },
          { label: "Project Tracking:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email, Zoom, MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "All Sized Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Full-Time" },
          { label: "Minimum Hiring Period:", value: "1 Month" },
          { label: "Starting Time:", value: "2 Days" },
          { label: "Project Tracking:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone-Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Why Hire Android Developers in the USA from DevApp Grid?",
    text: "DevApp Grid brings together experienced mobile app professionals who help businesses transform ideas into dependable Android applications. Our dedicated development teams combine technical expertise, practical experience, and a business-focused approach to deliver solutions aligned with your goals.",
    items: [
      {
        title: "Timely Android App Delivery",
        text: "We understand that project timelines directly affect business growth. Our development teams follow organized workflows and carefully planned milestones to keep projects moving forward while maintaining development quality.",
      },
      {
        title: "Flexible Engagement Options",
        text: "Every business has different development requirements. DevApp Grid offers flexible hiring options so you can select part-time, full-time, hourly, or project-based resources based on your scope, timeline, and budget.",
      },
      {
        title: "Dedicated Project Communication",
        text: "A dedicated project manager helps coordinate communication, monitor progress, manage priorities, and keep your team informed throughout the development process.",
      },
      {
        title: "Modern Development Technologies",
        text: "Our Android developers use modern tools, frameworks, and development practices to create applications that are scalable, secure, responsive, and prepared for future growth.",
      },
      {
        title: "Budget-Friendly Development",
        text: "We offer practical engagement models that help businesses manage development costs while gaining access to experienced Android professionals and a structured development process.",
      },
      {
        title: "Transparent Development Process",
        text: "We maintain clear communication around project scope, progress, timelines, and development requirements so you always have visibility into the work being completed.",
      },
      {
        title: "Focused on Project Outcomes",
        text: "Our development professionals focus on understanding your business objectives and building Android solutions that provide meaningful value to your users and organization.",
      },
    ],
  },

  benefits: {
    title: "Benefits of Choosing DevApp Grid as Your Android App Development Partner",
    points: [
      "Complete visibility throughout the Android app development lifecycle",
      "Flexible Agile development approach",
      "Efficient development and faster app deployment",
      "Experienced developers dedicated to your project",
      "Complete Android development from concept to launch",
      "Ongoing support to help keep projects on schedule",
    ],
  },

  services: {
    title: "Android App Development Services We Provide",
    text: "DevApp Grid provides a complete range of Android application development services designed to help businesses create, improve, and maintain reliable digital products. Our experienced specialists focus on quality, performance, usability, and long-term scalability.",
    cards: [
      {
        title: "Custom Android App Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our dedicated Android developers create customized applications around your business model, target audience, and product objectives. We build solutions that address real business challenges while providing a smooth and reliable experience for users.",
      },
      {
        title: "Android App Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Our services continue beyond application launch. DevApp Grid provides ongoing maintenance and technical support to help your Android application remain stable, secure, compatible, and responsive as technologies and user expectations evolve.",
      },
      {
        title: "Android App Upgrade",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Keep your existing Android application competitive with modern upgrades and improvements. Our upgrade services can introduce new capabilities, improve application performance, strengthen security, and enhance overall stability.",
      },
      {
        title: "UI/UX Design",
        icon: '/images/app-iIntegration-icn.png',
        text: "We design intuitive and visually engaging Android interfaces that make applications easier and more enjoyable to use. Our designers focus on clear navigation, consistent visual elements, and experiences that align with your brand and audience.",
      },
      {
        title: "Android App Consulting",
        icon: '/images/android-app-porting-icn.png',
        text: "Our Android consultants help you define the right technical direction before development begins. From selecting the technology stack to planning features, architecture, and development workflows, we help establish a practical strategy for your application.",
      },
      {
        title: "QA and Testing",
        icon: '/images/android-app-consulting.png',
        text: "Our quality assurance specialists test Android applications across different scenarios to identify functional issues, usability concerns, performance problems, and technical defects. Thorough testing helps deliver a smoother and more dependable application.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Choose DevApp Grid",
    text: "Partner with skilled Android developers to support your business growth through flexible monthly or fixed-price development models tailored to your project needs.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "We value honest and open collaboration. Our clients receive clear updates about project progress, priorities, timelines, and development activities.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides experienced and dedicated Android professionals who work as an extension of your team. Our specialists bring technical knowledge, consistent communication, and a focused approach to each project.",
      },
      {
        title: "Flawless Design",
        icon:'/images/cs-ui-ux-design-icn.png',
        text: "Our design specialists create polished Android interfaces that combine visual appeal, intuitive navigation, and a consistent experience across the application.",
      },
      {
        title: "Cost-Effective",
        icon:'/images/fixbg-icn-em.png',
        text: "Our flexible engagement options help businesses control development expenses while gaining access to skilled Android professionals and dependable technical expertise.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hiredotnetdevelopers: ServicePage = {
  hero: {
    h1: "Hire Skilled .NET Developers",
    h2: "Partner With a Trusted ASP.NET Development Company",
    text: "Microsoft .NET continues to be a widely adopted technology for building secure, scalable, and high-performance applications in the USA. Skilled .NET and ASP.NET developers at DevApp Grid help transform business concepts into reliable digital solutions, from planning and development to testing, integration, deployment, and ongoing support. Businesses can hire experienced .NET developers to build applications that align with their technical and business objectives. With the evolving IT landscape, .NET technologies offer the flexibility and scalability needed to support modern business applications. Hiring dedicated .NET developers from DevApp Grid gives businesses access to professionals who can develop customized solutions, improve application performance, enhance user experiences, and maintain consistent quality throughout the development lifecycle.",
    points: [
      "No Freelancers",
      "Save Up to 50% With Timely Project Delivery",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Web, Mobile & Software Development Company",
    text: "DevApp Grid delivers offshore web, mobile, and software development services for businesses worldwide. Our experienced professionals combine technical expertise, collaborative communication, and modern development practices to create high-performance technology solutions that can adapt to changing business needs.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Hire Dedicated .NET Developers",
    paragraphs: [
      "Modern businesses have access to many popular programming technologies, including Python, Java, Ruby, and PHP. However, Microsoft .NET with C# offers a powerful ecosystem for building complete, reliable solutions within the Microsoft development environment. It supports rich development tools, flexible templates, database connectivity, and seamless integration capabilities.",
      ".NET also enables developers to create engaging user interfaces and smooth user experiences with extensive support for modern frameworks, libraries, components, and development templates.",
      "Businesses across consulting, outsourcing, product development, and startup environments rely on .NET to build applications for different industries. Organizations can hire C# and .NET developers according to their technical requirements, project scope, and growth objectives.",
      "With ASP.NET and C#, developers can connect applications with cloud platforms, databases, APIs, and other business systems. The technology supports everything from responsive web applications to mobile-connected solutions while providing a flexible environment for developing applications with multiple programming languages.",
    ],
    image: "/images/dedicated-net-right.jpg",
    imageAlt: "Hire dedicated .NET developers",
  },

  whyChoose: {
    title: "",
    text: "Hiring experienced .NET professionals can help organizations build secure, scalable, and high-performing digital products. Skilled developers can improve development efficiency, reduce technical challenges, and deliver dependable solutions within a practical timeframe. ASP.NET is widely used for applications such as customized CRM platforms, Azure-powered cloud solutions, centralized business dashboards, B2B and B2C applications, live-streaming web and mobile platforms, REST API integrations, IoT-enabled systems, gaming applications, manufacturing software, and finance-focused solutions.",
    image: "/images/unity-engine-gd.jpg",
    imageAlt: "Hire dedicated .NET developers",
  },

  hiring: {
    title: "Business Models for Hiring ASP.NET Developers",
    text: "DevApp Grid offers flexible engagement options for custom software, web, and mobile development. Choose from Full-time, Hourly, or Project-based hiring models based on your project scope, timeline, and resource requirements.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "160 Hours/Month" },
          { label: "Communication:", value: "Zoom, MS Teams, and Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Task" },
          { label: "Communication:", value: "Email" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance & Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Hiring Period (Min):", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email, Zoom, MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "All Sized Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Full-Time" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "2 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Benefits of Hiring ASP.NET Developers",
    text: "Hiring experienced ASP.NET developers gives businesses access to full-stack expertise for building, improving, and maintaining modern applications across different industries and use cases.",
    items: [
      {
        title: "Website Maintenance and Support",
        text: "Experienced ASP.NET developers can manage new development, ongoing improvements, troubleshooting, performance optimization, and production support.",
      },
      {
        title: "Object-Oriented Development with .NET",
        text: "The object-oriented approach helps developers create organized, reusable, maintainable, and scalable applications while simplifying complex business logic and future enhancements.",
      },
      {
        title: "Multi-Language Development Capabilities",
        text: "The .NET ecosystem supports languages such as C#, F#, and other compatible technologies, allowing teams to select the right tools for different application requirements.",
      },
      {
        title: "Reusable Code Across Application Environments",
        text: "Developers can build reusable components and shared solutions that can be adapted for different industries, business processes, and application environments.",
      },
      {
        title: "Extensive .NET Frameworks and Libraries",
        text: "Developers can use a broad ecosystem of frameworks, packages, SDKs, and NuGet libraries to add specialized functionality and accelerate application development.",
      },
      {
        title: "Cross-Platform Application Development",
        text: "Modern .NET enables applications and APIs to run across multiple operating systems and environments, helping businesses create flexible technology solutions.",
      },
      {
        title: "Application Portability and Modernization",
        text: "Developers can assess existing applications, identify modernization opportunities, and move suitable workloads toward current .NET platforms and deployment environments.",
      },
      {
        title: "Modern Development Technologies",
        text: "Our developers work with contemporary front-end, back-end, mobile, cloud, API, DevOps, and CI/CD technologies to create dependable digital products.",
      },
    ],
   
  },

  benefits: {
    title: "Why Hire .NET Developers from DevApp Grid?",
    points: [
      "Work with experienced developers available across different time zones.",
      "Maintain complete visibility throughout the development process.",
      "Get flexible, scalable, agile, and customized development services.",
      "Scale smoothly from emerging projects to large enterprise applications.",
      "Benefit from dependable delivery and flexible support availability.",
      "Build intelligent applications with AI-ready development capabilities.",
      "Stay connected through convenient and reliable communication channels.",
      "Support international projects with processes designed for global delivery.",
      "Follow recognized quality and process standards for consistent outcomes.",
      "Align developer schedules with your preferred EST, PST, CST, or MST working hours.",
      "Handle data-intensive workloads, real-time streams, and connected sensor systems efficiently.",
      "Infrastructure support: assistance with software upgrades, cloud migration, system modernization, and IT architecture assessments.",
    ],
  },

  services: {
    title: "Expertise You Get With Our ASP.NET Developers",
    text: "When selecting dedicated .NET developers, it is important to evaluate their technical capabilities, industry knowledge, and ability to work with modern development practices. Our developers bring expertise across the following areas.",
    cards: [
      {
        title: "Strong Outsourcing Expertise",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Organizations looking for scalable software solutions can work with full-stack .NET developers who understand modern front-end and back-end technologies. Our developers can work with Angular, Bootstrap, jQuery, HTML5, and related tools to create responsive and maintainable applications.",
      },
      {
        title: ".NET E-Commerce Applications",
        icon: '/images/android-app-consulting.png',
        text: "Experienced .NET developers can create secure and flexible e-commerce platforms tailored to specific business models. From customer-facing storefronts to administrative portals and integrations, the development approach can be adapted to changing business requirements.",
      },
      {
        title: "ASP.NET CMS Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Our .NET specialists can develop content management systems that simplify publishing, editing, organizing, and managing digital content. We focus on creating structured workflows that make complex content operations easier to maintain and scale.",
      },
      {
        title: "Advanced Cloud Solutions",
        icon: '/images/app-iIntegration-icn.png',
        text: "Our developers can build and deploy cloud-ready .NET applications using Microsoft Azure services. From application hosting to cloud integrations and scalable architectures, we help businesses take advantage of modern cloud infrastructure.",
      },
      {
        title: ".NET Application Modernization",
        icon: '/images/android-app-porting-icn.png',
        text: "Existing applications can be modernized with .NET technologies to improve scalability, maintainability, and overall performance. Developers can also leverage SDKs, NuGet packages, and modern components to extend applications with new capabilities.",
      },
      {
        title: "Quality Assurance & Testing",
        icon: '/images/android-app-consulting.png',
        text: "Our .NET development process includes structured testing to validate application functionality, business rules, integrations, and user workflows. Automated and functional testing practices help identify issues early and improve the stability and reliability of the final application.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Choose DevApp Grid",
    text: "Partner with skilled .NET developers to strengthen your development capabilities, accelerate delivery, and build reliable digital products through flexible monthly or fixed-price engagement options.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "We prioritize clear communication and honest collaboration, keeping clients informed about project progress, development milestones, and important decisions.",
      },
      {
        title: "Dedicated Development Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides dedicated teams of experienced developers with specialized technical skills. Our ASP.NET professionals focus on delivering dependable solutions, understanding your requirements, and working as an extension of your internal team.",
      },
      {
        title: "Flawless Design",
        icon:'/images/cs-ui-ux-design-icn.png',
        text: "We combine strong .NET engineering with thoughtful interface design to create applications that are attractive, intuitive, responsive, and easy for users to navigate.",
      },
      {
        title: "Cost-Effective Development",
        icon:'/images/fixbg-icn-em.png',
        text: "We understand the importance of controlling development costs. Our flexible .NET engagement models help businesses access skilled talent while keeping project investments practical and predictable.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hireflutterappdevelopers: ServicePage = {
  hero: {
    h1: "Hire Flutter App Developer Company in the USA",
    h2: "Hire Dedicated Flutter App Developers at DevApp Grid",
    text: "As a trusted mobile app development company in the USA, DevApp Grid delivers high-quality mobile applications designed to meet modern business needs. Our experienced development team combines innovative ideas with reliable technologies to build feature-rich apps that provide a seamless user experience. Flutter, Google\u2019s open-source UI software development kit, is one of the technologies our developers use to create modern and visually appealing applications. Our Flutter app developers build scalable mobile solutions that work smoothly across both Android and iOS platforms while helping businesses bring their ideas to life.",
    points: [
      "Work With Certified Flutter Developers",
      "Clear and Effective Communication",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore and Experienced Flutter App Development Company",
    text: "DevApp Grid provides professional Flutter development services for businesses looking to build modern, scalable, and dependable cross-platform applications. Our development team combines technical expertise, structured processes, and user-focused design to create applications that perform consistently across supported platforms. From early planning to deployment and ongoing improvements, we work closely with clients to deliver solutions aligned with their business objectives.",
  },

stats: [
  { value: "10+", label: "Years of expertise", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Benefits of Hiring Dedicated Flutter Developers",
    paragraphs: [
      "With Flutter, our experienced developers can build applications for multiple platforms from one shared codebase. This approach helps reduce development time, simplify maintenance, and control overall development costs. If you have a mobile app concept ready to bring to life, hiring dedicated Flutter developers from DevApp Grid can help turn your vision into a reliable digital product.",
      "Although Flutter allows developers to work with a unified codebase, the resulting applications can still provide a smooth, platform-specific experience across different devices.",
      "When you hire Flutter developers from DevApp Grid, you gain access to visually engaging interfaces, responsive layouts, and consistent user experiences. Our team focuses on creating interfaces that remain intuitive and attractive across a wide range of screen sizes and platforms.",
    ],
    image: "/images/flutter-app-right.jpg",
    imageAlt: "Hiring Flutter developers",
  },

  hiring: {
    title: "Hire Dedicated Flutter Developers from Our In-House Team",
    text: "DevApp Grid provides three flexible engagement options for software, web, and mobile application development: Full-time, Hourly, and Project-based. Each model is structured to give businesses greater control over resources, timelines, and development requirements.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "8 Hours/Day, 160 Hours/Month" },
          { label: "Communication:", value: "Zoom / Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Task" },
          { label: "Communication:", value: "Email" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance & Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Hiring Period (Min):", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email / MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "All Sized Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Full-Time" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "2 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Why Choose DevApp Grid for Flutter Developers for Hire in the USA?",
    text: "Businesses choose DevApp Grid for Flutter development because we combine technical expertise, flexible engagement options, and a strong focus on delivering dependable digital products. If you are planning to hire Flutter developers in the USA, here are several advantages of working with our team.",
    items: [
      {
        title: "Faster Time to Market",
        text: "Our team follows efficient development practices and streamlined workflows to help businesses move from an initial concept to a market-ready Flutter application without unnecessary delays.",
      },
      {
        title: "Strong Return on Investment",
        text: "We focus on delivering practical Flutter solutions that align with your budget, business objectives, and long-term growth plans. Our development approach is designed to maximize the value of your technology investment.",
      },
      {
        title: "Focus on Client Satisfaction",
        text: "Our team prioritizes your requirements and feedback throughout the project. We use modern Flutter capabilities to create secure, scalable, and user-friendly applications that support your business goals.",
      },
      {
        title: "Flexible Engagement Options",
        text: "Every project has different resource and delivery requirements. Our hiring models allow you to select an engagement approach that fits your timeline, workload, and budget.",
      },
      {
        title: "Competitive Pricing",
        text: "DevApp Grid combines experienced professionals, reliable development practices, and cost-conscious engagement models to provide quality Flutter development without unnecessary expenses.",
      },
      {
        title: "Transparent Communication",
        text: "We keep clients informed about development progress, project milestones, technical decisions, and important updates so that everyone remains aligned throughout the engagement.",
      },
      {
        title: "Ongoing Support",
        text: "Our relationship does not end at deployment. We provide continued technical assistance and maintenance to help keep your Flutter application stable, secure, and ready for future improvements.",
      },
    ],
  },

  benefits: {
    title: "Why Businesses Choose DevApp Grid for Flutter Development",
    points: [
      "Flexible hiring options tailored to project goals and resource requirements",
      "An experienced project manager who coordinates communication and development throughout the engagement",
      "Modern development tools, frameworks, and technologies for efficient implementation",
      "Clear and predictable pricing with no unexpected charges",
      "Confidentiality agreements designed to protect your business information and project ideas",
      "Complete Flutter development support from initial planning through post-launch maintenance",
    ],
  },

  services: {
    title: "Services Offered by Our Dedicated Flutter Developers",
    text: "DevApp Grid provides a complete range of Flutter development services to support businesses throughout their digital journey. From product design and development to testing, upgrades, and ongoing support, our team remains available to help you achieve your project objectives.",
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our designers use Flutter's flexible UI capabilities to create clean, engaging, and user-friendly application interfaces. We combine thoughtful layouts, visual consistency, and intuitive navigation to create experiences that keep users engaged.",
      },
      {
        title: "Custom Flutter App Development",
        icon: '/images/android-app-consulting.png',
        text: "Our Flutter specialists build custom mobile applications around your unique business processes, target audience, and product goals. Every solution is planned and developed to deliver the functionality and performance your business requires.",
      },
      {
        title: "App Upgrade",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Regular application upgrades help keep your Flutter product secure, stable, and competitive. Our developers can enhance existing features, introduce new capabilities, improve compatibility, and optimize application performance as your business evolves.",
      },
      {
        title: "App Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "Our Flutter development team handles the complete application lifecycle, from concept and architecture to development, integration, and deployment. We build scalable applications designed around your business requirements and delivery objectives.",
      },
      {
        title: "QA and Testing",
        icon: '/images/android-app-porting-icn.png',
        text: "Our quality assurance specialists thoroughly evaluate Flutter applications for functionality, usability, compatibility, security, and performance. Comprehensive testing helps identify issues early and ensures a smooth experience for end users.",
      },
      {
        title: "App Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "After launch, our team continues to support your Flutter application with ongoing maintenance and technical assistance. We help resolve issues, improve stability, monitor performance, and keep your application running reliably.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With Us",
    text: "At DevApp Grid, we work as an extension of your business team. We understand your requirements, plan the solution, design the experience, develop the application, test every component, and support the product after launch. This end-to-end approach helps us build lasting relationships with businesses across different industries.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "We believe in maintaining clear and honest communication. Our clients receive regular updates on project progress, milestones, and important development decisions.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid brings together experienced Flutter developers and skilled technology professionals who work closely with clients to deliver dependable solutions. Our dedicated teams adapt to project requirements and focus on achieving measurable development outcomes.",
      },
      {
        title: "Flawless Design",
        icon:'/images/in-house-team.png',
        text: "We combine creative thinking with practical UX principles to create Flutter applications that look polished, feel intuitive, and provide an enjoyable experience for users.",
      },
      {
        title: "Cost-Effective",
        icon:'/images/fixbg-icn-em.png',
        text: "We understand the importance of managing development budgets. Our flexible engagement options and efficient development practices help businesses access professional Flutter expertise while keeping costs under control.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hireiphoneappdevelopers: ServicePage = {
  hero: {
    h1: "iPhone App Developers",
    h2: "iPhone App Development Company",
    text: "At DevApp Grid, we focus on transforming innovative ideas into engaging and high-performing iOS applications. Our team combines creativity, technical expertise, and modern development practices to build solutions that align with your business objectives. Hire dedicated iOS developers from DevApp Grid to create powerful mobile experiences that help your products connect with users and stand out in the market. With the mobile market becoming increasingly competitive, our skilled app development team delivers responsive, scalable, and customized iOS solutions for startups, growing businesses, and established enterprises. From concept and UI design to development and deployment, DevApp Grid provides complete iOS app development services. Our designers and developers leverage modern technologies, reliable frameworks, and proven development methodologies to build distinctive applications that deliver a smooth user experience.",
    points: [
      "Cost-Effective Solutions & Timely Delivery",
      "Transparent Pricing With No Hidden Charges",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Experienced iPhone App Development Team for Your Business",
    text: "DevApp Grid provides professional iOS app development expertise backed by a modern development environment and an experienced in-house team. We work on applications of varying complexity while maintaining a strong focus on performance, usability, scalability, and business objectives. Our collaborative approach helps clients stay involved throughout the development journey and build long-term technology partnerships.",
  },

stats: [
  { value: "10+", label: "Years of expertise", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Satisfied Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Why Does Your Business Need a Dedicated iOS Application?",
    paragraphs: [
      "Whether you are launching a startup or managing an established enterprise, an iOS application can create significant value for your business. A professionally developed iOS app can strengthen customer engagement, improve brand visibility, and create new opportunities for revenue growth. With the right strategy, investing in an iOS application can become a valuable long-term business decision.",
      "Millions of people around the world use iPhones and other Apple devices every day. This gives businesses an opportunity to connect with a highly engaged audience through a dedicated mobile experience designed specifically for the iOS ecosystem.",
      "At DevApp Grid, our dedicated iPhone app developers create purposeful and innovative applications that help businesses differentiate themselves in competitive markets. A successful app should not only perform reliably but should also provide an engaging experience that keeps users connected with your products and services.",
      "A well-designed iOS application can make it easier for customers to interact with your business while delivering a smooth, intuitive, and consistent digital experience across supported Apple devices.",
      "Modern customers are increasingly comfortable using mobile applications for shopping, communication, services, and everyday activities. An iOS app allows your business to stay connected with this audience through personalized experiences, timely notifications, special promotions, and relevant updates that encourage continued engagement.",
      "A feature-rich iOS application can also strengthen your brand presence and help establish greater trust with your audience. By offering a reliable and polished mobile experience, your business can communicate its value more effectively while building stronger relationships with existing and potential customers.",
    ],
    image: "",
    imageAlt: "",
  },

  hiring: {
    title: "Hire Dedicated iOS Developers from an In-House Team",
    text: "DevApp Grid provides three flexible engagement options for custom software, web, and mobile app development: Full-time, Hourly, and Project-based. Each model is designed to help you choose the right level of expertise, control, and resource commitment for your business requirements.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "160 Hours/Month" },
          { label: "Communication:", value: "Zoom, MS Teams" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers" },
          { label: "Minimum Hiring Period:", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Tasks" },
          { label: "Communication:", value: "Communication Tools" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance & Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly Developer" },
          { label: "Minimum Hiring Period:", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email, Zoom, MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "All Sized Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Full-Time Team" },
          { label: "Minimum Hiring Period:", value: "1 Month" },
          { label: "We Can Start In:", value: "2 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Why Businesses Choose DevApp Grid for Dedicated iOS Development",
    items: [
      {
        title: "Modern Tools and Technologies",
        text: "Our dedicated iOS developers work with current platform capabilities and modern development practices to build applications with useful features such as real-time tracking, device integrations, notifications, and more.",
      },
      {
        title: "Purpose-Built and Engaging Applications",
        text: "We focus on creating distinctive iOS applications that reflect your business identity, solve real customer needs, and provide an engaging digital experience.",
      },
      {
        title: "Ongoing Technical Assistance",
        text: "Our support team remains available to help monitor, maintain, troubleshoot, and improve your application after launch so your business can continue operating smoothly.",
      },
      {
        title: "Agile Development Approach",
        text: "We use an agile workflow that encourages regular feedback, continuous improvement, and efficient delivery throughout the development lifecycle.",
      },
      {
        title: "Clear Project Communication",
        text: "A dedicated project manager keeps communication organized and ensures that you remain informed about milestones, progress, priorities, and upcoming deliverables.",
      },
      {
        title: "Confidentiality and Data Protection",
        text: "We respect the confidentiality of your product concepts, business information, and project materials and can establish appropriate confidentiality agreements before development begins.",
      },
      {
        title: "Budget-Conscious Development",
        text: "DevApp Grid provides practical engagement options designed to help businesses manage development costs while maintaining the quality and functionality of their iOS applications.",
      },
      {
        title: "Experienced iOS Development Professionals",
        text: "Our in-house team brings experience across different industries and application types, allowing us to adapt our development approach to the specific requirements of each project.",
      },
    ],
    text: ""
  },

  benefits: {
    title: "Why Choose DevApp Grid for Your iOS App Development Project?",
    points: [
      "Flexible and straightforward pricing models tailored to your project needs",
      "Reliable iOS applications delivered on schedule while keeping your budget in focus",
      "Experienced iOS developers with strong expertise in mobile application development",
      "Transforming your app concept into a customized and business-focused iOS solution",
      "Rapid prototyping, efficient development, and streamlined deployment",
      "Clear and consistent communication throughout every stage of your iOS project",
      "A trusted development team serving businesses across different markets",
      "Focused on delivering measurable value and dependable results with every project",
      "Complete iOS development support from initial planning through post-launch",
      "Faster time-to-market without compromising application quality",
    ],
  },

  services: {
    title: "iPhone App Development Services We Provide",
    text: "",
    cards: [
      {
        title: "iOS App UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our creative UI/UX specialists design intuitive and engaging interfaces for iPhone applications. Every screen is carefully planned to make navigation simple, attractive, accessible, and enjoyable while maintaining a consistent experience throughout the application.",
      },
      {
        title: "Custom iOS App Development",
        icon: '/images/android-app-consulting.png',
        text: "We build tailor-made iOS applications around your business goals, workflows, and customer expectations. Our custom development approach helps solve specific business challenges, improve operational efficiency, and create digital products that support sustainable growth.",
      },
      {
        title: "App Upgrade",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "If your existing iOS application needs modernization, our team can upgrade it with current tools, frameworks, and platform capabilities. We improve outdated functionality, enhance performance, and help your application remain compatible with evolving iOS requirements.",
      },
      {
        title: "Native iOS App Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "For businesses focused on delivering a dedicated iPhone experience, our native iOS development services provide the performance and platform integration you need. We create applications that are optimized for Apple devices and designed for smooth, dependable operation.",
      },
      {
        title: "QA and Testing",
        icon: '/images/android-app-porting-icn.png',
        text: "Our QA specialists thoroughly evaluate iOS applications for usability, functionality, security, compatibility, and performance. Detailed testing helps identify potential issues early and ensures your application provides a stable and dependable experience for end users.",
      },
      {
        title: "App Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Our relationship does not end after your application goes live. DevApp Grid provides ongoing maintenance and technical support to help keep your iOS application secure, updated, responsive, and aligned with changing business and platform requirements.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose DevApp Grid",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "We believe strong partnerships are built on honesty and clear communication. Our clients receive regular updates so they can stay informed about project progress, milestones, and deliverables.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid brings together experienced developers and technology professionals with a strong focus on iPhone application development. Our dedicated specialists work closely with clients to understand their objectives, solve technical challenges, and deliver applications built around their specific business needs.",
      },
      {
        title: "Flawless Design",
        icon:'/images/cs-ui-ux-design-icn.png',
        text: "We combine thoughtful UX planning with modern visual design to create iPhone applications that look polished, feel intuitive, and provide a smooth experience for your customers.",
      },
      {
        title: "Cost-Effective Development",
        icon:'/images/fixbg-icn-em.png',
        text: "We understand that every business has a defined development budget. Our engagement options are structured to provide practical solutions that balance application quality, technical requirements, timelines, and overall project investment.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hiremobileappdevelopers: ServicePage = {
  hero: {
    h1: "Hire Mobile App Developers USA",
    h2: "Build High-Performance Mobile Apps with Expert Developers",
    text: "DevApp Grid is a trusted mobile app development company delivering innovative app solutions across the USA and worldwide. Our dedicated team of mobile app developers in the USA brings expertise in building high-performance, user-friendly applications tailored to your business needs. From custom mobile applications to scalable solutions, we help startups, growing businesses, and established enterprises turn their ideas into powerful digital products.",
    points: [
      "Experienced Developers for Diverse Industries",
      "Tailored Mobile Apps at Competitive Pricing",
      "Confidentiality Protected by Strict NDA Agreements",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Offshore Mobile App Development Company",
    text: "DevApp Grid delivers mobile application development services for businesses looking to build customized, scalable, and cost-conscious digital products. Our experienced developers combine modern technologies, thoughtful design, and structured development practices to create applications that support long-term business growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Hire Mobile App Development Company",
    paragraphs: [
      "At DevApp Grid, our skilled developers leverage modern technologies to create powerful and customized mobile applications for Android and other platforms. Our technology expertise includes Flutter, Kotlin, Java, React Native, and other industry-leading frameworks. From gaming and entertainment to finance and business solutions, we build applications tailored to different industries.",
      "Whether you need an educational application, social networking platform, real estate solution, or a completely unique mobile product, our development team is prepared to bring your vision to life. DevApp Grid developers begin working closely with you from the moment you hire our team, ensuring your requirements and goals remain at the center of the development process.",
      "DevApp Grid is a trusted choice for businesses seeking reliable and customized mobile app development solutions. Whether you are an emerging startup or an established enterprise, our team delivers every project with dedication, technical expertise, and a strong focus on quality. We aim to build long-term partnerships by consistently delivering solutions that create measurable business value.",
    ],
    image: "/images/mobile-app-india-right.jpg",
    imageAlt: "Best mobile app developers near me",
  },

  hiring: {
    title: "Hire Dedicated Developers from an In-House Team",
    text: "DevApp Grid provides flexible engagement options for custom software, web, and mobile application development, including Full-time, Hourly, and Project-based models. These options allow businesses to choose the right development approach based on project scope, timeline, resources, and budget.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "160 Hours/Month" },
          { label: "Communication:", value: "Zoom / Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Task" },
          { label: "Communication:", value: "Email" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance & Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Hiring Period (Min):", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email / MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "All Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Full-Time" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "2 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Why Hire Professional DevApp Grid Mobile App Developers in the USA?",
    text: "Businesses choose DevApp Grid for mobile application development because we combine technical expertise, flexible engagement models, modern development practices, and a strong commitment to delivering quality digital products. Here are some of the key reasons companies work with our development team:",
    items: [
      {
        title: "Agile Methodology",
        text: "Our development teams use Agile practices such as SCRUM and KANBAN to organize work into manageable stages, improve collaboration, and respond quickly to changing project requirements.",
      },
      {
        title: "Direct Communication",
        text: "DevApp Grid encourages direct collaboration between clients and developers, making it easier to share ideas, provide feedback, clarify requirements, and make informed decisions throughout the project.",
      },
      {
        title: "Modern Technology Stack",
        text: "Our developers work with modern technologies including React Native, Flutter, Kotlin, C#, Java, and other frameworks to create secure, scalable, and high-performing mobile applications.",
      },
      {
        title: "Flexible Development Models",
        text: "Every business has different goals, resources, and technical requirements. DevApp Grid offers adaptable development models and specialized expertise for applications across industries such as finance, education, healthcare, retail, entertainment, and real estate.",
      },
      {
        title: "Cost-Effective Development Solutions",
        text: "DevApp Grid offers practical development solutions designed around different budgets and project scopes. Clients can select an engagement model that aligns with their financial and operational requirements.",
      },
      {
        title: "Transparent Processes",
        text: "We maintain visibility throughout planning, development, testing, and quality assurance. Regular updates and progress information help clients stay informed and involved in important project decisions.",
      },
      {
        title: "Reliable Delivery",
        text: "DevApp Grid focuses on delivering solutions that match the agreed project requirements, functionality, and quality expectations while maintaining a clear development process from concept through launch.",
      },
    ],
  },

  benefits: {
    title: "Why Choose DevApp Grid?",
    points: [
      "Clear and transparent communication throughout every stage, from planning and development to testing and deployment.",
      "Applications are built by experienced, skilled, and dedicated professionals working closely with every client.",
      "Flexible engagement options are available to match different project requirements and budgets.",
      "We follow proven Agile practices including SCRUM and LEAN principles for efficient project delivery.",
      "Efficient planning and development processes help keep projects on schedule.",
      "DevApp Grid creates scalable and future-ready solutions designed to adapt as your business and technology requirements evolve.",
    ],
  },

  services: {
    title: "Services We Offer",
    text: "DevApp Grid provides comprehensive mobile app development services designed to help businesses create secure, engaging, and high-performing digital products. Our development process focuses on quality, usability, scalability, and long-term performance.",
    cards: [
      {
        title: "App Testing",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Before launch, every application goes through comprehensive testing to evaluate functionality, usability, compatibility, performance, and security. Our quality checks help identify potential issues and ensure the application is ready for a reliable user experience.",
      },
      {
        title: "App Integration",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid integrates mobile applications with essential third-party platforms, APIs, cloud services, and business systems. Seamless integration helps applications exchange data securely and efficiently while creating a connected digital ecosystem.",
      },
      {
        title: "App Upgrade",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "As mobile technology and user expectations continue to change, applications need regular improvements. DevApp Grid provides upgrade services that introduce new capabilities, strengthen security, improve performance, and maintain compatibility with current platforms.",
      },
      {
        title: "Development Services",
        icon: '/images/app-iIntegration-icn.png',
        text: "Our development team helps businesses transform ideas into practical mobile experiences. We collaborate with clients on functionality, technology selection, interface requirements, and product goals before moving into development, ensuring the final application aligns with the intended business vision.",
      },
      {
        title: "UI/UX Design",
        icon: '/images/android-app-porting-icn.png',
        text: "DevApp Grid designs intuitive interfaces that combine visual appeal with smooth navigation. Our UI/UX approach focuses on usability, accessibility, consistency, and engaging interactions to help create mobile experiences that users can understand and enjoy.",
      },
      {
        title: "Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Our relationship with clients continues after the application goes live. DevApp Grid provides ongoing technical assistance, maintenance, troubleshooting, monitoring, and updates to help keep your mobile application stable, secure, and performing efficiently.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With Us",
    cards: [
      {
        title: "Integrity and Transparency",
        icon:'/images/transparency-Integrity-icn.png',
        text: "We value honest collaboration and clear communication. Clients receive regular updates about project progress, milestones, and important development decisions.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides access to specialized professionals with experience across mobile development, design, testing, and technology. Dedicated teams work closely with clients to understand their goals and deliver dependable, high-quality applications.",
      },
      {
        title: "Flawless Design",
        icon:'/images/cs-ui-ux-design-icn.png',
        text: "Our UI/UX specialists combine creativity, usability, and modern design principles to create polished mobile interfaces that provide a smooth and engaging experience.",
      },
      {
        title: "Cost-Effective",
        icon:'/images/fixbg-icn-em.png',
        text: "We understand that every project has financial considerations. DevApp Grid offers flexible engagement options and practical development approaches to help businesses receive strong technical value within their planned budget.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hirelaraveldevelopers: ServicePage = {
  hero: {
    h1: "Hire Laravel Developers",
    h2: "Build Scalable Web Applications with Expert Laravel Developers",
    text: "Looking to hire skilled Laravel developers? DevApp Grid provides a team of experienced Laravel professionals dedicated to developing secure, scalable, and high-performance web applications. Our developers possess strong expertise in Laravel along with modern technologies such as React Native, Flutter, Swift, Kotlin, and Java. By following Agile development practices, we ensure smooth collaboration, faster delivery, and flexible development processes. From customized solutions and enhanced security to cost-efficient development, our Laravel experts build applications designed around your specific business objectives. With more than 7 years of industry experience, a 100% client retention rate, and over 1500 successfully delivered projects, DevApp Grid is a reliable technology partner for Laravel development services.",
    points: [
      "Transparent Pricing",
      "Hire Skilled Laravel Developers",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Developing Desktop, Web & Mobile Applications",
    text: "DevApp Grid delivers Laravel-based solutions across desktop, web, and mobile application environments. Our dedicated developers use modern technologies, scalable architecture, and Agile development practices to build digital products aligned with the specific goals of each business.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Hire Laravel Developers",
    paragraphs: [
      "Laravel is a robust and flexible PHP framework widely recognized for building secure, scalable, and high-performing web and mobile applications. Its clean MVC architecture, expressive syntax, powerful development tools, and built-in security capabilities help businesses create reliable digital products with an efficient development workflow.",
      "Laravel simplifies complex development tasks through features such as authentication, database management, routing, caching, and protection against common web vulnerabilities. Its performance-focused architecture also makes it suitable for applications that need to grow with changing business requirements.",
      "At DevApp Grid, our Laravel developers combine technical expertise, modern development practices, and Agile methodologies to create customized solutions for businesses. From planning and development to testing and deployment, we focus on delivering secure, maintainable, and scalable applications while keeping project goals, timelines, and budgets in mind.",
    ],
    image: "/images/best-laravel-app-dev.jpg",
    imageAlt: "Best Laravel app developers",
  },

  hiring: {
    title: "Hire Dedicated Laravel Developers from DevApp Grid",
    text: "DevApp Grid provides flexible engagement models for custom software, web, and mobile application development, including Full-time, Hourly, and Project-based hiring. Each model is designed to provide flexibility while giving businesses the right development resources for their goals.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "160 Hours/Month" },
          { label: "Communication:", value: "Zoom / Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Task" },
          { label: "Communication:", value: "Email" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance and Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Hiring Period (Min):", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email / MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "All Sized Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Full-Time" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "2 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Advantages of Hiring Dedicated Laravel Developers from DevApp Grid",
    text: "If you need experienced Laravel professionals for your next digital product, DevApp Grid provides dedicated development resources selected according to technical requirements, project complexity, and business objectives. Here are some key benefits of working with our Laravel developers:",
    items: [
      {
        title: "Modern Technology",
        text: "Our Laravel specialists work with current development tools, libraries, and frameworks to create modern desktop, web, and mobile solutions that are prepared for evolving technology requirements.",
      },
      {
        title: "Agile Development",
        text: "DevApp Grid follows Agile practices to encourage collaboration, shorten development cycles, incorporate feedback, and keep projects moving efficiently.",
      },
      {
        title: "Flexible Engagement Models",
        text: "Businesses can select an engagement model that fits their project scope, budget, timeline, and resource requirements without compromising development quality.",
      },
      {
        title: "High Performance",
        text: "Our developers focus on optimized architecture, clean code, and efficient Laravel implementation to build applications that deliver dependable performance and scalability.",
      },
      {
        title: "Cost-Efficient Solutions",
        text: "DevApp Grid helps businesses control development expenses through practical technology choices, flexible hiring options, and solutions designed around the available budget.",
      },
      {
        title: "Transparent Process",
        text: "Clients receive clear communication about project progress, development activities, timelines, and deliverables so they can remain informed throughout the engagement.",
      },
      {
        title: "Requirement-Focused Development",
        text: "Our Laravel developers build applications around the client's functional requirements, business goals, and user expectations to create solutions that align closely with the intended product vision.",
      },
    ],
  },

  benefits: {
    title: "DevApp Grid – A Trusted Choice for Laravel Development",
    points: [
      "DevApp Grid protects client concepts and confidential project information through appropriate confidentiality agreements.",
      "Skilled, trained, and experienced Laravel developers are available for dedicated projects.",
      "Our development teams follow Agile practices for flexible and efficient project delivery.",
      "Flexible engagement models are available to match different project requirements and budgets.",
      "Our forward-thinking development approach prepares applications for future enhancements and evolving business needs.",
      "Every development milestone goes through quality assurance before it moves to the next stage.",
      "Ongoing technical assistance is available whenever clients need additional support.",
      "Modern and intuitive UI/UX experiences help make applications simple and engaging for users.",
    ],
  },

  services: {
    title: "Our Laravel Development Services",
    text: "As a Laravel development company focused on quality and innovation, DevApp Grid delivers solutions designed around the unique needs of every business. Our services include:",
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid creates clean, intuitive, and engaging interfaces that make web and mobile applications easy to navigate. Our designers focus on usability, visual consistency, and a seamless experience across devices.",
      },
      {
        title: "Laravel Development Services",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid offers flexible Laravel development engagements, including hourly and fixed-price options. Our developers work according to defined requirements, milestones, and timelines to deliver dependable solutions.",
      },
      {
        title: "Experienced Developers",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid brings together experienced Laravel professionals with practical knowledge of modern development tools, testing practices, and application architecture to build solutions that meet business objectives.",
      },
      {
        title: "Quality-Driven Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid follows a structured quality process throughout development. Every feature is reviewed and tested against the agreed requirements to ensure the final product delivers consistent performance and reliability.",
      },
      {
        title: "Technical Support",
        icon: '/images/android-app-porting-icn.png',
        text: "Our Laravel specialists remain available after development to help with troubleshooting, maintenance, updates, and technical improvements. Support plans can be tailored to the ongoing needs of your application.",
      },
      {
        title: "Clear Communication",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid maintains direct and transparent communication with clients throughout the project. Regular feedback, discussions, and progress updates help ensure the product continues to align with the original vision.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose DevApp Grid",
    cards: [
      {
        title: "Transparency and Trust",
        icon:'/images/transparency-Integrity-icn.png',
        text: "At DevApp Grid, we value clear communication and complete transparency. Our clients stay informed about every stage of their project and can confidently track its progress.",
      },
      {
        title: "Dedicated Development Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid brings together experienced and dedicated development teams equipped to handle projects of different sizes and complexities. Our skilled professionals focus on delivering reliable solutions, maintaining quality, and helping businesses achieve their technology goals.",
      },
      {
        title: "Creative and Flawless Design",
        icon:'/images/cs-ui-ux-design-icn.png',
        text: "Our team at DevApp Grid combines creativity with modern design principles to build engaging, intuitive, and visually appealing digital experiences that help your applications stand out.",
      },
      {
        title: "Cost-Effective Solutions",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid delivers practical and cost-effective development solutions without compromising quality. We work within your budget while focusing on performance, scalability, and long-term value.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hiresoftwaredevelopers: ServicePage = {
  hero: {
    h1: "Hire Dedicated Software Developers",
    h2: "Pre-Vetted Experts, Dedicated & In-House Software Programmers",
    text: "Bring your software ideas to life with DevApp Grid's dedicated team of skilled software developers. Our in-house experts create reliable, scalable, and innovative software solutions tailored to your business needs. With a focus on quality, performance, and affordability, DevApp Grid helps businesses overcome complex challenges through custom software development.",
    points: [
      "Experienced Software Developers",
      "Successfully Delivered 1500+ Projects",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Why DevApp Grid?",
    text: "From initial research and planning through design, development, quality assurance, and deployment, DevApp Grid manages every stage of the software development journey. Our in-house team provides end-to-end expertise to create reliable digital products that deliver lasting business value.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Hire Software Developers for Your Business Needs",
    paragraphs: [
      "DevApp Grid is a trusted software development company delivering innovative and scalable software solutions for businesses across different industries. Our experienced team of software developers works closely with startups, enterprises, and growing brands to turn ideas into high-performing digital products.",
      "We begin every project by understanding your business objectives, technical requirements, target audience, and expected outcomes. This detailed approach allows our team to build solutions that align with your vision and provide real business value.",
      "Our developers follow a structured and quality-focused process throughout design, development, testing, and deployment. When you hire software developers from DevApp Grid, you get access to skilled professionals, efficient development practices, and cost-effective solutions tailored to your requirements.",
    ],
    image: "/images/software-de-right.jpg",
    imageAlt: "Hire dedicated software developers USA from DevApp Grid",
  },

  hiring: {
    title: "Hire Dedicated Developers from an In-House Team",
    text: "DevApp Grid provides flexible engagement options for custom software, web, and mobile application development, including Full-time, Hourly, and Project-based models. Choose the model that best fits your project scope, timeline, and resource requirements.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "160 Hours/Month" },
          { label: "Communication:", value: "Zoom / Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers/Team" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Task" },
          { label: "Communication:", value: "Email" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance and Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Hiring Period (Min):", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email, Zoom, MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "Small and Medium Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Full-Time" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "2 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Why Hire Dedicated Software Developers From DevApp Grid?",
    text: "Businesses choose DevApp Grid for our combination of technical expertise, flexible engagement models, transparent communication, and commitment to delivering software that supports real business objectives. Here are some key benefits of working with our dedicated development team.",
    items: [
      {
        title: "On-Time Delivery",
        text: "DevApp Grid follows organized development processes and clear project milestones to help ensure software projects stay on schedule and progress smoothly from planning to deployment.",
      },
      {
        title: "Client-Centric Approach",
        text: "We keep your business goals and project requirements at the center of every decision, building long-term partnerships through collaboration, transparency, and dependable service.",
      },
      {
        title: "Faster Time to Market",
        text: "Our experienced developers use modern frameworks, tools, and efficient workflows to accelerate development while maintaining quality and performance.",
      },
      {
        title: "Cost-Effective Development",
        text: "DevApp Grid offers practical and scalable development solutions designed to provide strong value for startups, small businesses, and established enterprises.",
      },
      {
        title: "Dedicated Project Manager",
        text: "A dedicated project manager coordinates communication, priorities, timelines, and development activities so you always have a clear point of contact throughout the engagement.",
      },
      {
        title: "Professional Developers",
        text: "Our development team brings experience across multiple technologies and industries, helping businesses create secure, scalable, and high-performing software products.",
      },
    ],
  },

  benefits: {
    title: "Why Choose DevApp Grid as a Software Development Partner?",
    points: [
      "Experienced software development professionals with proven expertise.",
      "Deliver high-quality software solutions tailored to business goals.",
      "End-to-end software development under one roof.",
      "A transparent and client-focused development approach.",
      "Modern technologies and reliable development infrastructure.",
      "Clear communication and complete visibility throughout development.",
      "Reliable project execution with timely delivery.",
    ],
  },

  services: {
    title: "We Offer Software Development Services in USA",
    text: "",
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our creative UI/UX specialists design intuitive and engaging digital experiences that reflect your brand identity. We create clean, user-friendly interfaces that make software simple, attractive, and enjoyable to use.",
      },
      {
        title: "Software Consulting",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid provides strategic software consulting to help businesses choose the right technologies, architecture, and development roadmap. Our experts evaluate your requirements and recommend practical solutions aligned with your long-term goals.",
      },
      {
        title: "Software Upgrade",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Keep your software competitive with timely upgrades and modern technologies. DevApp Grid enhances existing systems with new features, improved performance, stronger security, and better scalability to support evolving business requirements.",
      },
      {
        title: "Custom Software Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid develops customized software solutions designed around your unique workflows, goals, and customer needs. We create scalable and feature-rich applications that address operational challenges while supporting future growth.",
      },
      {
        title: "QA and Testing",
        icon: '/images/android-app-porting-icn.png',
        text: "Our quality assurance specialists combine manual and automated testing to validate software performance, functionality, usability, and security. Every release is carefully evaluated to identify issues and deliver a dependable final product.",
      },
      {
        title: "Support and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid provides ongoing support and maintenance after deployment to keep your software stable, secure, and efficient. Our team monitors performance, resolves technical issues, and helps ensure your application continues to meet changing business needs.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With DevApp Grid",
    cards: [
      {
        title: "Unparalleled Designs",
        icon:'/images/transparency-Integrity-icn.png',
        text: "DevApp Grid combines modern design principles with the latest creative tools to build visually engaging interfaces and digital experiences that connect with users and strengthen your brand.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides access to a dedicated pool of skilled software professionals with expertise across modern technologies. Our team collaborates closely with clients to deliver reliable solutions, consistent performance, and high-quality development outcomes.",
      },
      {
        title: "Powerful Codes",
        icon:'/images/cs-ui-ux-design-icn.png',
        text: "Our developers use proven programming languages, frameworks, and development practices to create clean, maintainable, secure, and high-performing code for every software project.",
      },
      {
        title: "Seamless Communication",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid keeps clients informed throughout the development lifecycle with clear updates, collaborative discussions, and accessible communication through calls, email, and video meetings.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hirereactjsdeveloper: ServicePage = {
  hero: {
    h1: "React JS Developers",
    h2: "Hire Skilled React JS Developers",
    text: "If you are searching for reliable React JS developers in the USA, DevApp Grid can help turn your vision into a powerful digital solution. Whether you are building a startup product or expanding an established business, having a fast, engaging, and user-friendly application can help you reach more customers. Our React JS developers create modern applications with intuitive UI/UX designs, smooth performance, and scalable architecture. Every project is developed with careful attention to functionality, usability, and business objectives. DevApp Grid brings together skilled and experienced React JS professionals who are committed to delivering high-quality development services. Our team understands diverse business requirements and follows a flexible approach to deliver solutions that match your goals, budget, and timeline. From creating interactive interfaces to developing feature-rich and scalable web applications, our developers focus on delivering dependable solutions that provide long-term value for your business.",
    points: [
      "Industry-Focused React JS Development",
      "Strict NDA and Data Protection",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "DevApp Grid Developing Web, Mobile & Desktop Applications",
    text: "At DevApp Grid, our development team builds web, mobile, and desktop applications using modern technologies and proven engineering practices. Our technology capabilities include React JS, React Native, Angular, and Node.js, enabling us to create scalable and customized digital solutions. Our focus remains on delivering reliable applications that align with business goals and user expectations.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Hire Top Dedicated React JS Developers in USA",
    paragraphs: [
      "At DevApp Grid, businesses can hire skilled developers to create modern web and mobile applications using powerful technologies. Whether you need an Android or iOS application, our development team works with technologies such as React JS, React Native, and Kotlin to build solutions aligned with your business goals.",
      "When you work with DevApp Grid, you gain more than application development. Our team focuses on timely delivery, modern functionality, strong security, intuitive experiences, and dependable quality throughout the development lifecycle.",
      "Our React JS developers follow Agile methodologies and proven development practices to create efficient and scalable applications. We use structured workflows such as SCRUM to improve collaboration, minimize unnecessary rework, and keep development focused on your objectives.",
      "DevApp Grid stays focused on delivering reliable digital products by combining technical expertise with a quality-driven development process. Every stage is carefully planned and reviewed to maintain consistency and performance.",
      "Our dedicated React JS developers can work on a wide range of applications. DevApp Grid has experience with reusable development approaches that can accelerate project delivery, while our team can also create fully customized solutions based on unique business requirements.",
      "Whether you need a web application or a mobile solution for Android and iOS, DevApp Grid provides professional development support from concept to deployment. We prioritize quality at every stage and carefully evaluate the application before final delivery.",
    ],
    image: "/images/react-dev-et.jpg",
    imageAlt: "Hire dedicated React JS developers in USA",
  },

  whyChoose: {
    title: "Looking to Hire a Dedicated Development Team?",
    text: "DevApp Grid brings together experienced developers and designers who combine technical expertise with creative thinking to turn your digital ideas into reliable, high-quality solutions.",
    image: "/images/why-choose-us-cl.jpg",
    imageAlt: "Hire a dedicated development team",
  },

  hiring: {
    title: "Hire Dedicated Developers from an In-House Team",
    text: "DevApp Grid provides flexible engagement models for custom software, web, and mobile application development, including Full-time, Hourly, and Project-based hiring. These options allow businesses to select the right development approach based on their timeline, resources, and project requirements.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "160 Hours/Month" },
          { label: "Communication:", value: "Zoom / Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Task" },
          { label: "Communication:", value: "Email / MS Teams" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance & Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Hiring Period (Min):", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
    ],
  },

  highlights: {
    title: "Why Hire Dedicated React JS Developers?",
    text: "Businesses need experienced development professionals who can transform concepts into secure, scalable, and engaging applications. Hiring dedicated React JS developers from DevApp Grid provides several advantages, including:",
    items: [
      {
        title: "Transparency",
        text: "DevApp Grid follows a transparent workflow so clients can stay informed about project progress, milestones, deliverables, and development activities throughout the engagement.",
      },
      {
        title: "Communication",
        text: "Our developers collaborate with clients through convenient communication channels, making it easier to share requirements, review progress, provide feedback, and make informed decisions.",
      },
      {
        title: "Customized Solutions",
        text: "DevApp Grid develops solutions around specific business objectives rather than relying only on standard templates. Our team can adapt existing approaches or build customized functionality from the ground up.",
      },
      {
        title: "Flexible Engagement Models",
        text: "Businesses can select an engagement model that suits their project scope, timeline, and budget. DevApp Grid offers flexible options designed to provide practical development support without unnecessary commitments.",
      },
      {
        title: "Modern Technology",
        text: "DevApp Grid uses modern development tools, frameworks, and programming technologies to create scalable digital products. Our technology capabilities include React JS, React Native, Angular, C#, Kotlin, Objective-C, Swift, Flutter, and Java.",
      },
      {
        title: "Agile Best Practices",
        text: "Our team follows structured Agile practices to improve collaboration, accelerate development, and make efficient use of project resources. Depending on the project, methodologies such as Scrum and Lean practices can be incorporated into the workflow.",
      },
      {
        title: "Upgrades and Support",
        text: "DevApp Grid supports applications beyond initial development with maintenance, feature enhancements, performance improvements, and technical assistance to help businesses keep their products reliable and up to date.",
      },
    ],

  },

  benefits: {
    title: "Benefits of Choosing DevApp Grid Developers",
    points: [
      "DevApp Grid maintains transparency throughout the development process.",
      "Experienced developers dedicated to delivering high-quality applications.",
      "DevApp Grid follows Agile methodologies and proven development practices.",
      "Budget-friendly and customized solutions designed around business needs.",
      "Applications are reviewed at every development stage to maintain quality.",
      "Our developers remain focused on the assigned project and its objectives.",
      "Modern and scalable applications built for evolving business requirements.",
      "Flexible technical support plans for ongoing development needs.",
      "Applications include essential security measures such as authentication and authorization.",
      "Client concepts and project information remain protected through strict Non-Disclosure Agreements (NDA).",
    ],
  },

  services: {
    title: "Our React JS Services",
    text: "React JS and React Native continue to be popular technologies for modern application development. At DevApp Grid, we offer a range of React JS development services designed to support different business requirements, including:",
    cards: [
      {
        title: "High-Performance Apps",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our React JS developers build responsive and efficient applications with reusable components, helping businesses achieve smooth experiences and faster development cycles.",
      },
      {
        title: "Server-Side Development",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid developers create reliable server-side solutions using React JS with Node.js and can also develop cross-platform mobile applications with React Native.",
      },
      {
        title: "Flexible Development Services",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid offers flexible engagement options, allowing businesses to hire React JS developers through fixed-price or hourly development models according to project requirements.",
      },
      {
        title: "Component-Based Applications",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid creates modular React JS applications using reusable components that can manage individual states and be expanded as your product grows in complexity.",
      },
      {
        title: "Technical Support",
        icon: '/images/android-app-porting-icn.png',
        text: "Our experienced team remains available to assist with technical concerns, maintenance requirements, improvements, and ongoing application support.",
      },
      {
        title: "Application Upgrades",
        icon: '/images/android-app-consulting.png',
        text: "Our developers can enhance existing applications without disrupting the user experience. React JS enables efficient interface updates and makes it easier to introduce new functionality over time.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With Us",
    text: "DevApp Grid combines technical expertise, structured development processes, and a client-focused approach to deliver digital products that align with business requirements. From planning and analysis to development and deployment, our team works closely with clients throughout the project. Here are some reasons businesses choose to partner with DevApp Grid:",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "DevApp Grid values open communication and honest collaboration, keeping clients informed about project progress, priorities, and important development milestones.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides dedicated React JS professionals who bring strong technical knowledge and practical development experience to your projects. Our team works closely with your requirements to create scalable, dependable, and engaging digital products that support long-term business growth.",
      },
      {
        title: "Flawless Design",
        icon:'/images/cs-ui-ux-design-icn.png',
        text: "We create engaging React JS applications with clean interfaces, thoughtful user experiences, and visually consistent designs tailored to your brand.",
      },
      {
        title: "Cost-Effective Solutions",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid understands the importance of project budgets and delivers React JS solutions designed to provide strong functionality and value without unnecessary development costs.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hirereactnativedevelopers: ServicePage = {
  hero: {
    h1: "Hire React Native Developers",
    h2: "Hire Dedicated React Native Developers in USA",
    text: "DevApp Grid is a trusted mobile app development company specializing in modern methodologies and advanced technologies to create high-quality mobile applications. Our experienced React Native developers build innovative, scalable, and feature-rich mobile apps tailored to meet the unique requirements of businesses across the USA. At DevApp Grid, our React Native developers leverage a shared codebase to create powerful applications for multiple platforms. With React Native, developers can build and maintain apps for different operating systems using a unified development approach, helping businesses reduce development time, optimize resources, and deliver consistent user experiences.",
    points: [
      "Seamless Communication",
      "Experienced React Native Developers",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "DevApp Grid – Web, Mobile & Software Development Solutions",
    text: "DevApp Grid delivers comprehensive web, mobile, and software development solutions for businesses looking to transform their ideas into reliable digital products. Our developers use modern technologies such as React Native to build tailored applications around specific business goals. Some of our key achievements include:",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Highly Skilled React Native Developers",
    paragraphs: [
      "DevApp Grid is a reliable mobile app development company that leverages modern technologies such as React Native to create innovative digital solutions. Businesses can hire DevApp Grid React Native developers on an hourly, full-time, or project-based model based on their specific requirements.",
      "When you choose DevApp Grid React Native developers, you gain access to experienced professionals who deliver customized, scalable, and cost-efficient mobile applications. Our team works with technologies including Kotlin, Java, Xamarin, and C#, while also utilizing Objective-C and Swift for iOS application development. We focus on delivering reliable solutions that are built for performance, flexibility, and long-term growth.",
    ],
    image: "/images/proficient-react-native-right.jpg",
    imageAlt: "Most proficient React Native developers",
  },

  hiring: {
    title: "Hire Dedicated React Native Developers from DevApp Grid",
    text: "DevApp Grid provides flexible engagement options for custom software, web, and mobile application development, including Full-time, Hourly, and Project-based models. Each option is structured to provide flexibility while helping businesses access the right development expertise for their project.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "160 Hours/Month" },
          { label: "Communication:", value: "Zoom / Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developer/Team" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Task" },
          { label: "Communication:", value: "Email, Zoom, and MS Teams" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance & Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Hiring Period (Min):", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email / MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "All Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Dedicated Team" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "2 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Hiring DevApp Grid React Native Developers – A Smart Advantage",
    text: "From emerging startups to established enterprises, businesses need dependable development expertise to turn their mobile ideas into successful products. DevApp Grid React Native developers combine technical knowledge, practical experience, and a business-focused approach to deliver high-quality applications. Key advantages include:",
    items: [
      {
        title: "Customized Solutions",
        text: "Our developers create tailored React Native solutions based on your business objectives, technical requirements, target audience, and product vision.",
      },
      {
        title: "Agile Development",
        text: "DevApp Grid follows Agile development practices to encourage faster iterations, continuous feedback, efficient resource utilization, and timely product delivery.",
      },
      {
        title: "Flexible Engagement Models",
        text: "Choose a hiring model that fits your project scope, timeline, and budget. Our flexible options make it easier to scale development resources as your requirements evolve.",
      },
      {
        title: "Transparent Process",
        text: "We maintain clear communication and provide regular updates throughout the development lifecycle, giving clients visibility into milestones, progress, and deliverables.",
      },
      {
        title: "Direct Communication",
        text: "DevApp Grid encourages direct collaboration between clients and development teams, making it easier to share feedback, discuss ideas, and make informed product decisions.",
      },
      {
        title: "Technical Support",
        text: "Our team provides ongoing technical assistance during development and after deployment to help keep your React Native application stable, updated, and performing efficiently.",
      },
      {
        title: "Reliable Deliverables",
        text: "DevApp Grid focuses on delivering applications that align with the agreed specifications, functionality, and project objectives, ensuring consistency between the planned solution and the final product.",
      },
    ],
  },

  benefits: {
    title: "Why Hire React Native Developers from DevApp Grid?",
    points: [
      "Complete visibility throughout the development lifecycle keeps you informed about project progress and milestones.",
      "Customized mobile applications designed around your business objectives and user requirements.",
      "Skilled, trained, and experienced React Native professionals.",
      "Agile practices such as Scrum, Kanban, and Lean principles to improve productivity and accelerate delivery.",
      "Reliable technical assistance and maintenance support after your application goes live.",
      "A commitment to delivering solutions that match the agreed requirements.",
    ],
  },

  services: {
    title: "Our End-to-End React Native Services",
    text: "DevApp Grid is committed to delivering dependable services throughout every stage of your project. Our clients can benefit from the following React Native development capabilities:",
    cards: [
      {
        title: "Truly Native Experiences",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our React Native developers create applications that deliver a native-like experience across platforms. Native components such as View, Image, and Text help create responsive and intuitive interfaces while maintaining a consistent user experience.",
      },
      {
        title: "Fast Refresh",
        icon: '/images/android-app-consulting.png',
        text: "Fast Refresh enables developers to see code updates quickly while working on an application. Changes can be reflected during development without repeatedly rebuilding the entire app, making iteration and testing more efficient.",
      },
      {
        title: "Extensive Library",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "React Native provides access to a broad ecosystem of components, libraries, and APIs. This extensive development environment helps our team accelerate application development while maintaining quality and functionality.",
      },
      {
        title: "Powerful React Native APIs",
        icon: '/images/app-iIntegration-icn.png',
        text: "React Native combines JavaScript with native platform capabilities, allowing developers to create flexible interfaces and connect applications with native functionality. This approach helps teams build feature-rich mobile products efficiently.",
      },
      {
        title: "Shared Codebase",
        icon: '/images/android-app-porting-icn.png',
        text: "A shared React Native codebase allows businesses to develop applications for multiple platforms while reusing a significant portion of the development work. This can simplify maintenance and help teams deliver consistent functionality across devices.",
      },
      {
        title: "Modular Architecture",
        icon: '/images/android-app-consulting.png',
        text: "React Native supports modular development, making applications easier to maintain and enhance over time. Developers can update individual parts of an application efficiently while keeping the overall product organized and scalable.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Choose DevApp Grid",
    text: "DevApp Grid combines strategic planning, technical expertise, thoughtful design, development, testing, and deployment to create mobile solutions that meet each client's unique requirements. Our structured approach helps businesses move from concept to launch with confidence. Here are some of the reasons companies choose to work with DevApp Grid:",
    cards: [
      {
        title: "Integrity and Transparency",
        icon:'/images/transparency-Integrity-icn.png',
        text: "We value honest collaboration and clear communication, keeping clients informed about project progress, milestones, and important development decisions.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid brings together dedicated professionals with experience in React Native and modern mobile development. Our team focuses on understanding project goals and delivering dependable technical solutions that support long-term product success.",
      },
      {
        title: "Flawless Design",
        icon:'/images/cs-ui-ux-design-icn.png',
        text: "Our team combines usability, visual design, and React Native development to create polished mobile experiences that are intuitive, engaging, and aligned with your brand.",
      },
      {
        title: "Cost-Effective Development",
        icon:'/images/fixbg-icn-em.png',
        text: "We understand the importance of managing development budgets effectively. Our React Native solutions focus on delivering strong functionality and quality while keeping development costs practical.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hirefullstackdevelopers: ServicePage = {
  hero: {
    h1: "Full Stack Developers",
    h2: "Hire Skilled Full Stack Developers",
    text: "DevApp Grid is a trusted full stack development company offering comprehensive development solutions across front-end and back-end technologies. Our full stack development expertise enables businesses and brands to build powerful digital products while accelerating their growth and performance. Our experienced full stack developers in USA have the technical knowledge and industry expertise to create high-quality applications tailored to your business requirements. With DevApp Grid full stack mobile app development services, businesses can build scalable and future-ready digital solutions. Our dedicated full stack developers USA leverage modern frameworks, tools, and technologies to develop mobile applications that help brands connect with customers worldwide. As a professional full-stack development company, DevApp Grid delivers innovative and reliable solutions designed to support long-term business success.",
    points: [
      "Developers selected according to your project needs",
      "Affordable and value-driven development solutions",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Experienced Full Stack Developers for Your Next Project",
    text: "DevApp Grid is a professional full stack development company offering experienced developers who build stable, scalable, and high-performing applications. Our team combines technical expertise with a practical understanding of modern product development to create solutions aligned with your business goals. From concept and design to development, testing, deployment, and ongoing support, we provide complete full stack development capabilities for businesses worldwide.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Focused Delivery", image: "/svg/icon-9.svg" },
],

  techStack: {
    title: "Full Stack Applications We Build for Different Industries",
    items: [
      "News and media applications",
      "Social networking applications",
      "Entertainment and streaming applications",
      "Banking and financial applications",
      "AR and VR solutions",
      "GPS and location-based applications",
      "Taxi and transportation apps",
      "E-commerce and marketplace platforms",
      "2D and 3D gaming applications",
    ],
  },

  about: {
    title: "Start Your App Development Journey by Hiring Full Stack Developers USA from DevApp Grid",
    paragraphs: [
      "At DevApp Grid, our skilled development professionals bring extensive experience in modern technologies such as Java, Python, PHP, Angular, and React to build powerful digital products. Our full stack app developers USA handle both client-side and server-side development while maintaining a strong focus on quality assurance, integration, and deployment.",
      "We provide flexible engagement options to suit different project requirements. You can hire full stack developers USA on a full-time, part-time, or hourly basis, allowing you to select a model that aligns with your budget, timeline, and development goals.",
      "Partner with DevApp Grid and access a dedicated team of full stack developers USA ready to contribute to your mobile app project. We follow a modern and forward-thinking development approach focused on creating applications that remain reliable, scalable, and adaptable over time. Our expertise covers the latest front-end and back-end technologies, enabling us to deliver complete full stack app development solutions. From enhancing existing features to building applications from the ground up, we combine your business objectives with advanced programming tools and proven development practices. Our team includes front-end developers, back-end specialists, QA professionals, database engineers, software developers, and project managers who work together to deliver dependable results.",
    ],
    image: "/images/kick-start-Fullstack.jpg",
    imageAlt: "Kick-start your app development",
  },

  hiring: {
    title: "Hire Dedicated Developers from Our Experienced Team",
    text: "DevApp Grid provides flexible engagement models for custom software, web, and mobile app development, including Full-time, Hourly, and Project-based hiring. These options allow you to choose the right development resources based on your project scope, schedule, and budget.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "160 Hours/Month" },
          { label: "Communication:", value: "Zoom, MS Teams and Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Task" },
          { label: "Communication:", value: "Email" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance & Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Hiring Period (Min):", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email, Zoom, MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "Small and Medium Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Full-Time" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "2 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Why Hire Dedicated Full Stack Developers from DevApp Grid?",
    text: "DevApp Grid provides comprehensive full stack development services for businesses seeking reliable solutions across multiple platforms. Our full stack applications are designed to perform smoothly across smartphones, tablets, and modern digital environments. Here are some key reasons businesses choose DevApp Grid as their technology partner.",
    items: [
      {
        title: "Detailed Consultation",
        text: "Before development begins, our specialists evaluate your requirements, objectives, and technical needs. Our full stack developers USA then recommend a practical development strategy focused on efficiency, scalability, and value.",
      },
      {
        title: "Strong Return on Investment",
        text: "Our results-focused full stack development services are designed to deliver meaningful business value while keeping development costs under control. We build solutions that support long-term growth and measurable outcomes.",
      },
      {
        title: "Complete Confidentiality",
        text: "DevApp Grid respects the privacy of every client and project. We follow appropriate confidentiality practices and protect sensitive business information, product concepts, and technical details throughout the engagement.",
      },
      {
        title: "Client-Focused Approach",
        text: "Your goals remain at the center of our development process. Our experienced team works closely with clients to understand their expectations, adapt to project requirements, and deliver solutions that match their business objectives.",
      },
      {
        title: "Ongoing Support and Maintenance",
        text: "Our relationship continues after launch. DevApp Grid provides ongoing technical assistance, maintenance, updates, and improvements to help keep your application secure, stable, and efficient.",
      },
      {
        title: "Scalable Development Solutions",
        text: "Our full stack solutions are built with future growth in mind. DevApp Grid developers can enhance and scale applications as your users, features, and business requirements evolve.",
      },
      {
        title: "Reliable Availability",
        text: "Our full stack app developers in USA remain accessible throughout the engagement to address questions, development needs, and technical requirements. Consistent communication helps keep your project moving forward.",
      },
    ],
  },

  services: {
    title: "Our Full Stack App Development Expertise",
    text: "",
    cards: [
      {
        title: "UI/UX Design",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our UI/UX specialists at DevApp Grid create clean, engaging, and user-friendly interfaces designed around your target audience. We transform concepts into intuitive experiences and provide a clear visual direction before development begins.",
      },
      {
        title: "Custom Full Stack Development",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid uses modern frameworks, development tools, and proven engineering practices to create customized full stack solutions. We design scalable software architectures that align with your business processes and long-term growth plans.",
      },
      {
        title: "QA and Testing",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Our quality assurance specialists thoroughly test full stack applications across functionality, usability, performance, and compatibility. Comprehensive testing helps identify potential issues and ensures a stable and dependable application before launch.",
      },
      {
        title: "Frontend Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "Our full stack developers in USA build responsive and engaging front-end experiences using modern technologies and reliable development practices. We focus on creating interfaces that are fast, accessible, intuitive, and consistent across devices.",
      },
      {
        title: "Backend Development Support",
        icon: '/images/android-app-porting-icn.png',
        text: "We develop secure and efficient backend systems that support smooth data processing, reliable APIs, and seamless database communication. A well-structured backend provides the foundation required for application performance, scalability, and stability.",
      },
      {
        title: "Upgrades and Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid provides ongoing maintenance and enhancement services to keep your full stack application secure, compatible, and efficient. Regular updates help address technical challenges, improve functionality, and keep your application aligned with changing business needs.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose DevApp Grid",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "At DevApp Grid, we value clear communication and honest collaboration. Clients receive regular updates and visibility into project progress throughout the development journey.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides access to skilled and experienced professionals who work together as dedicated development teams. Our specialists cover multiple technologies and focus on delivering dependable solutions while maintaining high standards of quality.",
      },
      {
        title: "Flawless Design",
        icon:'/images/cs-ui-ux-design-icn.png',
        text: "Our designers combine creativity, usability, and modern design principles to give your full stack applications polished interfaces and engaging user experiences.",
      },
      {
        title: "Cost-Effective",
        icon:'/images/fixbg-icn-em.png',
        text: "DevApp Grid understands the importance of efficient budgets. Our flexible hiring models and skilled full stack developers help businesses access quality development expertise without unnecessary costs.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const hireaidevelopers: ServicePage = {
  hero: {
    h1: "Hire AI Developers USA",
    h2: "Build Intelligent Applications with Expert AI Developers",
    text: "DevApp Grid, a trusted AI/ML development company in the USA, provides businesses with direct access to skilled AI developers specializing in machine learning, NLP, computer vision, LLMs, and intelligent automation. Our experienced professionals help organizations across the USA develop AI solutions designed to improve efficiency, streamline operations, automate processes, and support sustainable business growth.",
    points: [
      "Hire Skilled AI Developers",
      "Access experienced AI professionals available across the USA",
      "Connect with pre-vetted AI experts within 48 hours",
      "Sign an NDA before starting any project discussion",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Trusted AI Development Agency Across the USA",
    text: "DevApp Grid helps businesses across the USA create intelligent software and AI-powered solutions tailored to their unique requirements. Our experienced development team combines modern AI technologies with practical engineering expertise to deliver scalable, secure, and customized solutions focused on meaningful business outcomes.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "What Our AI Developers Build for Your Business",
    paragraphs: [
      "AI development is more than creating software \u2014 it is about applying intelligent technology to meaningful business challenges. Hire dedicated AI developers to create machine learning models that learn from your data, intelligent chatbots that engage customers, recommendation systems that improve conversions, and automation solutions that streamline everyday operations.",
      "Our developers work with Python, TensorFlow, PyTorch, OpenAI APIs, LangChain, Hugging Face, and other modern AI technologies. DevApp Grid has the technical expertise to develop intelligent systems for healthcare, logistics, fintech, e-commerce, and enterprise applications.",
      "We begin every project by understanding your business objectives, existing infrastructure, and technical requirements. Hire AI developers from DevApp Grid who can identify opportunities for practical AI adoption, address process inefficiencies, and create solutions aligned with measurable goals. Our developers work closely with your team and integrate AI capabilities into your technology ecosystem with minimal disruption.",
    ],
    image: "/images/dedicated-net-right.jpg", // yeh .NET wali image hai, AI ki image ho to path badal dein
    imageAlt: "Hire AI developers",
  },

  hiring: {
    title: "Flexible Hiring Models We Offer",
    text: "Every organization has its own development requirements. Some businesses need a dedicated AI team for long-term product development, while others require short-term expertise or support for a defined project. DevApp Grid provides flexible engagement models that help you select the right level of development support while maintaining control over timelines, resources, and budgets.",
    plans: [
      {
        title: "Full-Time Hiring",
        icon: "/images/-full-time-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "160 Hours/Month" },
          { label: "Communication:", value: "Zoom / Email" },
          { label: "Methodology:", value: "Agile" },
          { label: "Recommended For:", value: "Product Development" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Dedicated Developers" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "1 Day" },
          { label: "Project Tracker:", value: "Jira, Basecamp, Asana" },
          { label: "Billing:", value: "Monthly" },
        ],
      },
      {
        title: "Hourly Hiring",
        icon: "/images/emodel-hourly-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Hourly Task" },
          { label: "Communication:", value: "Email" },
          { label: "Methodology:", value: "Hybrid" },
          { label: "Recommended For:", value: "Maintenance & Support" },
          { label: "Scope Changes:", value: "Flexible" },
          { label: "Developer Engagement:", value: "Hourly" },
          { label: "Hiring Period (Min):", value: "2 Weeks" },
          { label: "We Can Start In:", value: "2 to 3 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Hourly" },
        ],
      },
      {
        title: "Project-Based Hiring",
        icon: "/images/hourly-hiring-icn.png", // icon ka path, jaise "/images/full-time.png"
        rows: [
          { label: "Duration:", value: "Fixed Timeline" },
          { label: "Communication:", value: "Email, Zoom, MS Teams" },
          { label: "Methodology:", value: "Waterfall" },
          { label: "Recommended For:", value: "All Sized Projects" },
          { label: "Scope Changes:", value: "Fixed" },
          { label: "Developer Engagement:", value: "Full-Time" },
          { label: "Hiring Period (Min):", value: "1 Month" },
          { label: "We Can Start In:", value: "2 Days" },
          { label: "Project Tracker:", value: "Basecamp" },
          { label: "Billing:", value: "Milestone Based" },
        ],
      },
    ],
  },

  highlights: {
    title: "Perks of Hiring AI Developers from DevApp Grid",
    items: [
      {
        title: "Optimize AI Development Costs",
        text: "Work with experienced AI professionals through a flexible engagement model that helps you manage development expenses while maintaining strong technical capabilities.",
      },
      {
        title: "Quick Developer Onboarding",
        text: "DevApp Grid can help you connect with suitable AI development talent quickly, reducing the delays commonly associated with traditional technical hiring processes.",
      },
      {
        title: "Full IP Ownership",
        text: "Your project code, trained models, datasets, documentation, and other agreed deliverables remain under your ownership according to the project agreement.",
      },
      {
        title: "Confidentiality from the Start",
        text: "We can establish an NDA before detailed project discussions, helping protect your business concepts, technical plans, and confidential information.",
      },
      {
        title: "US Time Zone Collaboration",
        text: "Our collaboration approach supports EST, CST, MST, and PST working hours, making it easier to coordinate meetings, feedback, and development activities in real time.",
      },
      {
        title: "Transparent Pricing",
        text: "Project estimates and engagement terms are clearly defined so you can plan your AI development budget without unexpected charges or unapproved scope changes.",
      },
      {
        title: "Direct Developer Collaboration",
        text: "Communicate directly with the professionals working on your solution, enabling faster feedback, clearer decisions, and better alignment throughout development.",
      },
      {
        title: "Comprehensive QA & Model Validation",
        text: "AI solutions go through quality checks, model validation, performance evaluation, and security-focused reviews to help ensure reliable production readiness.",
      },
    ],
    text: ""
  },

  benefits: {
    title: "Why Hire Dedicated AI Developers from DevApp Grid?",
    points: [
      "USA-Based Delivery Oversight: DevApp Grid provides reliable delivery coordination for USA-based businesses, giving you clear visibility into project progress, development milestones, and deliverables.",
      "Senior AI Talent (Pre-Vetted): Our AI professionals undergo technical evaluation before joining projects, allowing you to work with capable mid- and senior-level developers who can contribute effectively from the beginning.",
      "Aligned Time Zones: Our collaboration model supports US time zones, making communication, meetings, feedback, and development coordination easier throughout your working hours.",
      "Agile Development Process: Structured sprints, regular progress reviews, and project coordination help keep development transparent and aligned with your objectives from planning through deployment.",
      "NDA Signed Before Any Discussion: We prioritize confidentiality from the beginning and can establish an NDA before discussing your product concept, business information, or technical requirements.",
    ],
  },

  services: {
    title: "AI Expertise You Get With Our Developers",
    text: "Our AI specialists cover a broad range of disciplines, from machine learning and intelligent automation to generative AI applications and conversational systems. Explore the AI capabilities DevApp Grid can bring to your business.",
    cards: [
      {
        title: "Machine Learning Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our AI developers create supervised, unsupervised, and reinforcement learning models tailored to your business data. From predictive analytics and fraud prevention to demand forecasting, DevApp Grid develops ML solutions designed for accuracy, scalability, performance, and secure deployment.",
      },
      {
        title: "Generative AI Solutions",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid develops custom generative AI applications powered by leading and open-source language models. Our solutions can include AI content platforms, LLM applications, intelligent knowledge systems, prompt engineering, retrieval pipelines, guardrails, model optimization, and scalable backend integrations designed for practical business use.",
      },
      {
        title: "AI Chatbot Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Build intelligent conversational assistants that support customer service, internal operations, sales workflows, and lead qualification. DevApp Grid creates AI chatbots connected to your business data and processes, helping deliver relevant responses while providing a more personalized experience than generic chatbot tools.",
      },
      {
        title: "AI Integration & Automation",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid can integrate AI capabilities into your existing applications and workflows, including CRM automation, ERP intelligence, business process automation, and API-based AI services. Upgrade your current technology ecosystem with intelligent features without rebuilding your entire application from the ground up.",
      },
      {
        title: "Natural Language Processing (NLP)",
        icon: '/images/android-app-porting-icn.png',
        text: "Our NLP developers build solutions for text classification, sentiment analysis, entity recognition, document summarization, translation, and intelligent content processing. DevApp Grid creates language systems that understand context and can work with complex, unstructured business information across multiple use cases.",
      },
      {
        title: "Computer Vision & Image Intelligence",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid develops computer vision solutions for applications such as manufacturing inspection, security systems, object detection, retail analytics, and visual quality control. Our developers use technologies such as OpenCV, YOLO, MediaPipe, and custom neural networks to transform visual information into actionable business insights.",
      },
    ],
  },

  whyUs: {
    title: "What Makes DevApp Grid Different from Other AI Development Agencies",
    cards: [
      {
        title: "Proven Expertise in AI Development",
        icon:'/images/transparency-Integrity-icn.png',
        text: "DevApp Grid has extensive experience building reliable AI solutions that go beyond basic prototypes. Our team develops machine learning models, generative AI applications, intelligent chatbots, and automation systems for businesses across healthcare, finance, legal, e-commerce, and other industries. We focus on creating AI solutions that are ready for real-world users, production environments, and critical business operations.",
      },
      {
        title: "Dedicated AI Development Team",
        icon:'/images/in-house-team.png',
        text: "DevApp Grid provides a dedicated team of experienced AI professionals focused on your business objectives. You work directly with skilled developers, engineers, and project leaders who understand your requirements and maintain clear communication throughout the engagement. Our structured development process ensures consistent collaboration, dependable delivery, and long-term support for your AI initiatives.",
      },
      {
        icon:'/images/cs-ui-ux-design-icn.png',
        title: "Security and Compliance at Every Stage",
        text: "DevApp Grid understands that AI projects can involve confidential business information, customer data, healthcare records, financial details, and proprietary documents. Our development practices prioritize security and responsible data handling from the beginning. We can align development workflows with your compliance requirements, including HIPAA-aware and GDPR-aligned practices where applicable. Confidentiality agreements can be established before development begins, with data handled through secure and controlled environments.",
      },
      {
        title: "In-House Team, Complete Accountability",
        icon:'/images/fixbg-icn-em.png',
        text: "At DevApp Grid, our AI professionals work as part of an in-house team rather than being sourced through freelancer marketplaces. This gives you greater consistency, accountability, and continuity throughout your project. You avoid unexpected handoffs, inconsistent quality, and communication gaps. Instead, you work with a dependable team that understands your product, stays engaged with your goals, and takes ownership of delivering your AI solution.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const itstaffaugmentation: ServicePage = {
  hero: {
    h1: "IT Staff Augmentation Company",
    h2: "Build Your Team with Skilled Technology Professionals.",
    text: "DevApp Grid helps businesses strengthen their technology teams with experienced and carefully vetted IT professionals. As your dedicated staffing partner, we take the time to understand your project goals, technical requirements, and business priorities before connecting you with the right specialists. From software developers and UI/UX designers to QA engineers, project experts, and specialized technology professionals, our talent pool covers a wide range of skills and industries. With DevApp Grid, you can quickly expand your team, choose engagement models that fit your requirements, and access qualified professionals without the complexity and expense of traditional hiring. Our goal is to provide the right expertise at the right time, helping you accelerate projects, improve productivity, and achieve your business objectives.",
    points: [
      "Connect with vetted technology professionals",
      "Choose engagement options that suit your project",
      "Accelerate hiring with a smooth onboarding process",
      "Expand your technical capabilities whenever required",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Strengthen Your Project with Our IT Experts",
    text: "Expand your development capabilities with DevApp Grid's experienced IT professionals, carefully selected according to your technical requirements, project goals, and team culture. We identify, evaluate, and onboard skilled specialists efficiently, helping you improve collaboration, accelerate development, and maintain cost control. Whether you need additional expertise for a short-term initiative or want to build a dedicated team for a long-term project, DevApp Grid provides flexible staffing solutions that help your business grow without the complexities of conventional hiring.",
  },

stats: [
  { value: "10+", label: "Years of expertise", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Satisfied Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Focused Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Flexible Nearshore IT Staff Augmentation Services",
    paragraphs: [
      "DevApp Grid provides flexible nearshore staff augmentation services that connect your business with experienced professionals working within compatible time zones. This enables smoother communication, quicker collaboration, and efficient project execution. As your technology staffing partner, we identify, evaluate, and onboard specialists who match your technical requirements and business objectives. Whether you need additional resources for a short-term project or a dedicated team for an extended engagement, our flexible staffing options allow you to scale efficiently without the challenges of conventional recruitment. With DevApp Grid, you gain access to dependable professionals who bring the skills and adaptability required to move your projects forward.",
      "As an experienced IT staff augmentation provider, DevApp Grid delivers nearshore talent solutions designed to improve productivity and simplify workforce expansion. Our pre-screened professionals become an extension of your existing team, adapting to established workflows while maintaining project quality and continuity. By combining responsive hiring, technical expertise, and flexible engagement options, we help organizations meet development targets while staying within planned budgets and timelines.",
    ],
    image: "/images/Flexible-Nearshore-Staff-Augmentation-Services.webp",
    imageAlt: "Nearshore staff augmentation services",
  },

  whyChoose: {
    title: "Choose the Right IT Staff Augmentation Partner",
    text: "Selecting the right IT staff augmentation partner can make a significant difference in project delivery, team productivity, and overall development costs. DevApp Grid recognizes that every organization has different technical needs, timelines, and workforce challenges. Whether you want to address skill shortages, expand an existing development team, or add specialized expertise for a new product, we provide access to qualified professionals who can contribute from day one. Our software development staff augmentation services are designed to extend your in-house capabilities with professionals who complement your existing team. We prioritize technical expertise, communication, cultural compatibility, and long-term collaboration to create productive working relationships. With DevApp Grid supporting your staffing needs, you can increase development capacity, control recruitment expenses, and pursue innovation with greater flexibility.",
    image: "/images/Partnering-With-the-Ideal-IT-Staff-Augmentation-Company.webp",
    imageAlt: "Why choose DevApp Grid for IT staff augmentation",
  },

  benefits: {
    title: "The IT Staff Augmentation Approach We Follow",
    text: "Our IT staffing approach is built around flexibility, technical accuracy, transparent communication, and strong team alignment. We focus on connecting organizations with professionals who can contribute effectively while adapting to changing project requirements.",
    points: [
      "Identify Business Objectives & Project Needs",
      "Comprehensive Candidate Evaluation",
      "Client-led Candidate Interviews",
      "Adaptable Staffing Engagement Options",
      "Ongoing Talent Assistance & Coordination",
      "Connect With Worldwide Technology Talent",
      "Evaluate Technical & Cultural Compatibility",
      "Efficient Candidate Onboarding",
      "Clear & Consistent Communication",
      "Continuous Professional Development",
    ],
  },

  process: {
    title: "Our IT Staff Augmentation Process",
    text: "DevApp Grid follows a structured and transparent staffing process to connect you with professionals who closely match your project requirements. From understanding your needs and evaluating candidates to final selection and onboarding, every stage is designed to make team expansion efficient, predictable, and valuable. Our software development team augmentation model helps you access the right expertise while maintaining flexibility throughout the engagement.",
    steps: [
      {
        title: "Define Role and Requirements",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by learning about your project objectives, technical environment, expected deliverables, and required skill sets. This allows us to establish a clear role profile and identify the engagement structure that best supports your schedule and business priorities.",
      },
      {
        title: "Shortlist Candidates",
        icon: '/svg/proces-icon-2.svg',
        text: "Based on your requirements, we search for professionals with relevant technical capabilities, experience, and domain knowledge. Our team reviews each profile carefully to ensure the shortlisted candidates can contribute effectively to your project and working environment.",
      },
      {
        title: "Technical Interview",
        icon: '/svg/proces-icon-3.svg',
        text: "Selected professionals take part in focused technical discussions based on the competencies required for the position. We assess practical knowledge, problem-solving skills, communication, and technical depth to determine how well each candidate matches your project standards.",
      },
      {
        title: "Final Selection",
        icon: '/svg/proces-icon-4.svg',
        text: "Once the interviews are complete, you can select the professional who most closely matches your project needs. We support the selection stage by providing relevant candidate details and helping ensure a clear transition into the next phase of the engagement.",
      },
      {
        title: "Background Verification",
        icon: '/svg/proces-icon-5.svg',
        text: "Before onboarding, we verify relevant employment information, qualifications, professional references, and other necessary details. This additional review helps ensure the selected professional meets the reliability and compliance expectations associated with your organization.",
      },
      {
        title: "Contract & Onboarding Formalities",
        icon: '/svg/proces-icon-6.svg',
        text: "After the final selection, DevApp Grid coordinates the necessary agreements and onboarding activities. We help organize access to required systems, establish communication practices, and align the professional with your project processes for a smooth and productive start.",
      },
    ],
  },

  services: {
    title: "Access Experts for Full-Cycle IT Solution Development",
    text: "",
    cards: [
      {
        title: "Project Manager",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Project managers provide leadership, coordination, and strategic oversight throughout the development lifecycle. DevApp Grid can connect you with experienced managers who coordinate teams, resources, schedules, and deliverables while keeping development activities aligned with your business objectives.",
      },
      {
        title: "Business Analyst",
        icon: '/images/android-app-consulting.png',
        text: "Business analysts translate business objectives, user expectations, and operational requirements into clear development specifications. DevApp Grid provides analysts who help stakeholders and technical teams stay aligned, reduce ambiguity, and create solutions that address practical business and customer needs.",
      },
      {
        title: "Software Architect",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Software architects establish the technical structure behind reliable and scalable applications. They plan system architecture, evaluate technologies, define development standards, and create technical strategies that provide a solid foundation for secure, maintainable, and future-ready software.",
      },
      {
        title: "Software Developers",
        icon: '/images/app-iIntegration-icn.png',
        text: "Our software developers work across modern programming languages, frameworks, and platforms to create dependable digital products. DevApp Grid helps you add development specialists who can increase delivery capacity, support complex features, and adapt to your existing engineering practices and project timelines.",
      },
      {
        title: "QA Engineers",
        icon: '/images/android-app-porting-icn.png',
        text: "QA engineers help protect product quality through structured testing, validation, and defect identification. They evaluate functionality, usability, compatibility, and performance throughout development, helping your team detect issues earlier and deliver dependable software to end users.",
      },
      {
        title: "DevOps Engineers",
        icon: '/images/android-app-consulting.png',
        text: "DevOps engineers improve the connection between development and operations by introducing automation, deployment practices, monitoring, and infrastructure improvements. They help organizations release software efficiently, strengthen system reliability, and maintain scalable environments as project demands increase.",
      },
    ],
  },

  whyUs: {
    title: "Choose DevApp Grid for IT Staff Augmentation",
    text: "DevApp Grid provides flexible and scalable IT staff augmentation services designed around your business and technology requirements. We connect organizations with qualified developers, engineers, designers, analysts, and other technology specialists who can integrate with existing teams and contribute to project delivery. Whether you need additional support for a specific initiative or want to expand your technical workforce for long-term growth, our staffing approach helps you access relevant expertise when you need it.",
    cards: [
      {
        title: "Proven Global Talent Network",
        icon:'/images/Proven-Global-Network.webp',
        text: "DevApp Grid gives you access to a broad network of technology professionals, including developers, engineers, designers, analysts, and QA specialists. We evaluate candidates according to technical capabilities, relevant experience, communication skills, and project compatibility to help them integrate smoothly with your internal teams.",
      },
      {
        icon:'/images/Flexible-Engagement-Model.webp',
        title: "Flexible Engagement Options",
        text: "DevApp Grid offers staffing models that can adapt to different project sizes, timelines, and workforce requirements. Whether you need one specialist, several experts, or a complete technical team, our flexible approach helps you adjust resources as your development needs evolve while maintaining control over costs and delivery schedules.",
      },
      {
        title: "Transparent & Agile Process",
        icon:'/images/Transparent-and-Agile-Process.webp',
        text: "DevApp Grid maintains clear communication and an adaptable staffing process throughout the engagement. From candidate selection and onboarding to ongoing coordination, we keep you informed and ensure the professionals working with your team remain aligned with project objectives and changing priorities.",
      },
      {
        title: "Long-Term Value & Partnership",
        icon:'/images/Long-term-Value-and-Partnership.webp',
        text: "DevApp Grid focuses on creating productive, long-term relationships through dependable staffing and consistent project support. Our professionals are intended to contribute more than additional capacity by helping teams improve delivery, address technical challenges, introduce new capabilities, and scale their development operations sustainably.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const itstaffingagency: ServicePage = {
  hero: {
    h1: "IT Staffing Agency USA",
    h2: "Build High-Performing Development Teams Without the Hiring Delays",
    text: "DevApp Grid is a trusted IT staffing agency helping businesses across the USA access skilled technology professionals tailored to their unique requirements. We go beyond traditional recruitment by combining thorough technical evaluation with a business-focused approach, ensuring every professional aligns with your project objectives and team culture. Whether you need specialized developers for a short-term project or want to expand your technology team for long-term growth, DevApp Grid provides reliable, efficient, and flexible staffing solutions. Our network of carefully evaluated developers, engineers, and IT specialists enables you to strengthen your team quickly while keeping your focus on innovation and business growth.",
    points: [
      "Connect with thoroughly screened IT professionals",
      "Choose staffing options that fit your business",
      "Accelerate recruitment and team onboarding",
      "Scale your technical team with the right expertise",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Partner with DevApp Grid to Hire Skilled IT Professionals Across the USA",
    text: "Finding the right IT professional in a competitive talent market requires a focused and efficient hiring strategy. DevApp Grid helps businesses connect with experienced technology specialists across areas such as software development, cloud computing, artificial intelligence, cybersecurity, and more. Our talent-focused approach helps you find professionals whose technical capabilities and experience match your project requirements and business objectives.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Satisfied Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours Delivered", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality-Focused Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Build a Reliable IT & Tech Support Team Across the USA",
    paragraphs: [
      "Creating a dependable IT and technical support team across different locations requires access to the right professionals and an efficient recruitment process. DevApp Grid helps organizations simplify technology hiring by connecting them with experienced professionals across major technology markets in the USA. Whether you are expanding enterprise support operations, strengthening internal IT capabilities, or addressing talent shortages, we help you build teams that deliver dependable results.",
      "Our talent network includes support engineers, system administrators, help desk professionals, IT consultants, and other specialists prepared to contribute from day one. We recognize the importance of keeping business systems available and productive, so our recruitment approach emphasizes timely hiring while maintaining strong candidate standards. With DevApp Grid, businesses can access capable IT professionals who support efficient operations and help teams stay focused on their core objectives.",
    ],
    image: "/images/Flexible-Nearshore-Staff-Augmentation-Services.webp",
    imageAlt: "Reliable IT and tech support team",
  },

  whyChoose: {
    title: "DevApp Grid: Reliable IT Staffing and Recruitment Partner in the USA",
    text: "Finding qualified technology professionals requires an understanding of both the talent market and the specific needs of each organization. DevApp Grid combines market knowledge with a broad talent network to help businesses source capable IT professionals across the USA. Whether you are expanding operations in Dallas, building a technology team in New York, or hiring across other major business hubs, our process is designed to make recruitment straightforward and efficient. We begin by learning about your technical requirements, organizational environment, project expectations, and team structure before presenting suitable professionals. This personalized approach helps ensure candidates are aligned with your objectives and can contribute effectively from the beginning. Through a strong pool of vetted IT specialists and a quality-driven recruitment process, DevApp Grid helps organizations strengthen their teams while reducing the challenges associated with technology hiring.",
    image: "/images/Partnering-With-the-Ideal-IT-Staff-Augmentation-Company.webp",
    imageAlt: "Why choose DevApp Grid for IT staffing",
  },

  benefits: {
    title: "The DevApp Grid Approach to Effective IT Staffing",
    text: "DevApp Grid's IT staffing approach combines thoughtful candidate selection, efficient recruitment, and a clear understanding of your business requirements. We focus on connecting organizations with professionals whose skills, experience, and working style align with their technology goals, helping create stronger teams and smoother hiring experiences.",
    points: [
      "Define role requirements and hiring objectives",
      "Connect with a qualified technology talent pool",
      "Conduct detailed candidate evaluations",
      "Evaluate culture and collaboration fit",
      "Support a focused client interview process",
      "Streamlined candidate turnaround",
      "Flexible engagement and hiring models",
      "Clear and consistent communication",
      "Continued recruitment assistance",
    ],
  },

  process: {
    title: "Our Structured Vetting Process for IT Staffing",
    text: "Selecting the right technology professional requires more than reviewing a resume. DevApp Grid follows a structured, multi-stage evaluation process to identify candidates who meet the technical, professional, and project-specific expectations of our clients. From initial profile review through practical assessment, every stage is designed to help deliver capable professionals who can make a meaningful contribution to your team.",
    steps: [
      {
        title: "Profile Screening",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by carefully reviewing candidate profiles against your role requirements. Our recruitment team considers relevant experience, technical skills, project exposure, career history, and overall suitability to identify professionals who closely match the position before moving them to the next stage.",
      },
      {
        title: "Culture & Communication Fit",
        icon: '/svg/proces-icon-2.svg',
        text: "Technical ability is only one part of a successful placement. We assess communication style, adaptability, collaboration, professionalism, and work approach to determine how naturally each candidate can work within your existing environment and contribute to a productive team.",
      },
      {
        title: "Technical Assessment",
        icon: '/svg/proces-icon-3.svg',
        text: "Candidates complete a technical evaluation based on their specialization and the responsibilities of the role. We examine technical knowledge, problem-solving ability, practical expertise, and familiarity with relevant tools to confirm that each professional is prepared to handle real project requirements.",
      },
      {
        title: "Recruitment Interview",
        icon: '/svg/proces-icon-4.svg',
        text: "Our recruitment specialists conduct detailed conversations with shortlisted professionals to understand their experience, communication skills, career goals, availability, and professional approach. This additional stage helps ensure that candidates presented to clients are both qualified and genuinely suited to the opportunity.",
      },
      {
        title: "Role-Specific Evaluation",
        icon: '/svg/proces-icon-5.svg',
        text: "We use practical assignments and role-focused scenarios to understand how candidates approach challenges similar to those they may encounter on the job. Their execution, analytical thinking, decision-making, and ability to deliver practical solutions are reviewed before final selection.",
      },
      {
        title: "Final Selection & Delivery",
        icon: '/svg/proces-icon-6.svg',
        text: "Professionals who complete the evaluation process are presented as qualified candidates for your consideration. DevApp Grid focuses on matching each professional with the requirements you have defined, helping shorten hiring timelines and giving you greater confidence when expanding your technology team.",
      },
    ],
  },

  services: {
    title: "IT Staffing Roles DevApp Grid Can Help You Fill",
    text: "",
    cards: [
      {
        title: "Software Development & Engineering",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid helps businesses hire front-end, back-end, full-stack, and mobile development professionals capable of creating scalable, secure, and high-performing digital products. Our technology talent can support both new product development and ongoing engineering initiatives.",
      },
      {
        title: "Cloud, DevOps & Infrastructure",
        icon: '/images/android-app-consulting.png',
        text: "Our talent network includes cloud architects, DevOps specialists, infrastructure engineers, and system administrators who can help organizations manage environments, automate workflows, improve reliability, and prepare their technology infrastructure for growth.",
      },
      {
        title: "Data, AI & Analytics Experts",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid connects organizations with data analysts, data engineers, AI specialists, and machine learning professionals who can turn complex information into useful business insights. These specialists support data-driven strategies, automation, and intelligent technology solutions.",
      },
      {
        title: "Cybersecurity & Compliance Specialists",
        icon: '/images/app-iIntegration-icn.png',
        text: "Security-focused professionals from DevApp Grid can help protect applications, infrastructure, networks, and sensitive business information. Our cybersecurity talent can support security operations, risk management, compliance initiatives, vulnerability assessment, and broader information security requirements.",
      },
      {
        title: "IT Support, QA & Testing",
        icon: '/images/android-app-porting-icn.png',
        text: "We provide IT support professionals, quality analysts, automation testers, and software testing specialists who help organizations maintain reliable systems and high-quality products. DevApp Grid can support your operational and quality assurance needs with experienced technical talent.",
      },
      {
        title: "Project Management & IT Leadership",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid can help organizations find project managers, business analysts, technical consultants, and IT leaders who coordinate delivery and connect technology initiatives with business priorities. Our professionals can support project execution, stakeholder coordination, planning, and long-term technology growth.",
      },
    ],
  },

  whyUs: {
    title: "Choose DevApp Grid for Your IT Staffing Requirements",
    text: "The right staffing partner can make technology recruitment more organized, efficient, and aligned with your business objectives. DevApp Grid combines a broad technology talent network with a structured recruitment process to help organizations find qualified professionals across the USA. Whether you are expanding in Dallas, New York, or another technology hub, we provide a flexible approach designed around your hiring requirements.",
    cards: [
      {
        title: "Understanding of the IT Talent Market",
        icon:'/images/Proven-Global-Network.webp',
        text: "DevApp Grid understands the evolving technology talent landscape and the skills businesses need to build effective teams. We use this knowledge to identify professionals whose technical background, experience, and expectations are appropriate for the roles you need to fill.",
      },
      {
        title: "Access to a Diverse Technology Talent Pool",
        icon:'/images/Flexible-Engagement-Model.webp',
        text: "Our network gives businesses access to professionals across software engineering, cloud, data, cybersecurity, QA, IT support, and other technology disciplines. This broad reach makes it easier to explore qualified candidates for both specialized and general IT positions.",
      },
      {
        title: "Adaptable Staffing Models",
        icon:'/images/Transparent-and-Agile-Process.webp',
        text: "Every organization has different hiring requirements. DevApp Grid offers flexible staffing options that can support short-term projects, contract positions, dedicated resources, and longer-term team expansion based on your timelines, workload, and business priorities.",
      },
      {
        title: "Structured Recruitment & Ongoing Support",
        icon:'/images/Long-term-Value-and-Partnership.webp',
        text: "DevApp Grid follows a consistent screening and recruitment process designed to improve candidate quality and hiring efficiency. We maintain clear communication throughout the process and continue supporting your staffing requirements as your technology team and business needs evolve.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const applicationspromotions: ServicePage = {
  hero: {
    h1: "Application Promotions",
    h2: "We Focus on Improving Your App's Visibility, Reach, and App Store Optimization Performance.",
    text: "A great application needs the right promotion to reach its target audience. At DevApp Grid, our skilled application marketing team creates effective promotional strategies that increase app visibility, attract potential users, and help your application build a stronger presence in the competitive app marketplace.",
    points: [
      "Strengthen Your Brand Presence",
      "Deliver Greater Value to Your Users",
      "Create an Effective App Marketing Strategy",
      "Build Meaningful Customer Connections",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Unleash Your Digital Potential with Our USA-Based Marketing Agency",
    text: "Welcome to our USA-based Digital Marketing Agency, where we ignite success for your business. With a strategic blend of creativity and data-driven insights, we craft powerful digital campaigns that engage, convert, and grow your audience. Let us be your trusted partner in the ever-evolving digital landscape. Together, we\u2019ll achieve remarkable results and take your brand to new heights. Contact us today to start your journey towards digital excellence.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Mobile App Marketing",
    paragraphs: [
      "Building an application is only half of the deal. It is of no use until you deliver your app to your targeted users. This is a complex process and a true challenge considering the extremely tough competition in the mobile app development industry nowadays.",
      "However, Windows, Android, and iOS app promotion services appear to be a perfect solution to this problem.",
    ],
    image: "/images/mobile-app-marketing.jpg",
    imageAlt: "Mobile app marketing",
  },

  benefits: {
    title: "Why Choose DevApp Grid for App Promotion?",
    points: [
      "Here, at DevApp Grid, we assure to deliver measurable results. We use a data-driven approach to designing mobile app marketing strategies and evaluating performance.",
      "An efficient app with a strong app marketing process can help you monetize your app very effectively with DevApp Grid.",
      "Application promotion is all about creating a profitable business out of a mobile application. For this, we help you create and follow a clear and efficient app marketing strategy.",
      "At DevApp Grid, we are centrally focused on generating a high App Store Optimization score.",
      "We have solutions for every challenge with our full-cycle range of app promotion services. We know how to make your app stand out from the crowd.",
    ],
  },

  services: {
    title: "Application Promotions Services",
    text: "We are known among our clients for our top versatile application promotion strategies. Our marketing team creates result-driven promotional strategies and implements them. We stand in your shoes before implementing them to make it great for your app.",
    cards: [
      {
        title: "Prior-Launch Strategy",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "To begin with, it is important to understand the niche competition and app objective to frame a marketing strategy accordingly. Our experts draft a robust pre-launch digital strategy which assures the success of the application. We analyze the app store scenario to help you launch at the right time. We also provide consultancy regarding making the application unique so that it generates user interest.",
      },
      {
        title: "App Store Optimization",
        icon: '/images/android-app-consulting.png',
        text: "At DevApp Grid, we improve your app\u2019s visibility by optimizing it for searches on the app store. Our ASO experts focus on in-depth keyword research and optimize the apps with the use of relevant keywords, titles, and descriptions. We also work on A/B testing to measure the app\u2019s performance and make sure that it turns up in the search results of the customers. Our digital marketing experts make sure that the search terms, descriptions, and marketing materials are available in native languages.",
      },
      {
        title: "Analytics",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Another significant element of a comprehensive app marketing strategy is using analytics as it gives an insight into the performance. Our strategy includes tracking the user during the entire app life cycle. The analysis empowers us with useful data related to the users, which can be used to optimize the application for long-term user retention.",
      },
      {
        title: "User Engagement",
        icon: '/images/app-iIntegration-icn.png',
        text: "An effective strategy does not only relate to making the application visible but is concerned with driving user engagement too. While quality, creativity, and performance matter a lot, marketing too is equally vital for the app\u2019s success. We create a powerful post-launch campaign to engage users for the application as well as develop strong bonds with the customers. Our campaigns include promotional ideas such as videos, podcasts, social media, press releases, in-app advertising, review generation, and paid promotion.",
      },
      {
        title: "Reporting",
        icon: '/images/android-app-porting-icn.png',
        text: "DevApp Grid believes in delivering value with services. As a result, we provide reports about the efficacy of the mobile application as well as the areas where there is scope for improvement. Our experts also provide suggestions for fresh updates and improvements so that the app serves as a powerful branding tool for the business.",
      },
      {
        title: "Promotions and Contests",
        icon: '/images/android-app-consulting.png',
        text: "Targeted promotions and contests can infuse a new life in a campaign as they bring instant audience engagement. We design and implement great ideas for promotions, contests, coupons for new customers, etc. These promotional ideas bring the benefits of high engagement and sales as well as boost the popularity of your brand.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const searchengineoptimization: ServicePage = {
  hero: {
    h1: "SEO Services in Los Angeles",
    h2: "We Help Your Website Gain Better Visibility and Reach Higher Positions in Search Results",
    text: "At DevApp Grid, a trusted SEO Agency in  Los Angeles, we create tailored strategies to improve your website\u2019s search engine visibility and attract relevant visitors. Our SEO  Los Angeles services combine detailed research, technical optimization, quality content, and effective link-building strategies to help your business compete online. We begin with a comprehensive SEO assessment, develop a customized action plan, and continuously monitor performance to deliver sustainable growth. What sets DevApp Grid apart is our commitment to transparent processes and measurable outcomes. Our experienced SEO professionals follow industry best practices and adapt strategies as search algorithms evolve. If your website is struggling to generate organic traffic, DevApp Grid can help you build a stronger online presence, improve rankings, and reach the right audience. Get started with our SEO Services  Los Angeles and take your website\u2019s performance to the next level.",
    points: [
      "Cost-Effective SEO Solutions",
      "Follow the Latest Search Engine Algorithms",
      "Experienced SEO Professionals",
      "Strategic and Engaging Content Development",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Unlock Your Digital Growth with Our  Los Angeles-Based Marketing Agency",
    text: "Welcome to DevApp Grid, your  Los Angeles-based digital marketing partner focused on building stronger online brands. We combine creative ideas, strategic planning, and data-driven insights to develop digital campaigns that attract, engage, and convert your target audience. Our team works closely with businesses to create meaningful digital experiences and measurable growth opportunities. Partner with DevApp Grid and take your online presence to the next level.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  techCards: {
    title: "Award-Winning SEO Agency in  Los Angeles",
    paragraphs: [
      "DevApp Grid is a results-focused SEO agency in  Los Angeles dedicated to helping businesses strengthen their online presence. With a strategic approach to search engine optimization, our team works to improve visibility, attract relevant audiences, and generate meaningful business growth. We combine industry expertise, creative thinking, and proven SEO practices to help businesses compete effectively in the digital marketplace.",
      "Having trouble getting your website noticed online? DevApp Grid provides comprehensive SEO solutions designed to move your business closer to the top of search engine results pages (SERPs). Our SEO professionals focus on increasing organic visibility, attracting qualified website visitors, strengthening brand awareness, and supporting long-term sales growth through carefully planned optimization strategies.",
      "As a trusted SEO agency in  Los Angeles, DevApp Grid understands the challenges businesses face in a competitive digital environment. Our experienced team develops customized strategies based on your goals, industry, audience, and competition. From improving rankings to increasing conversions and revenue, we focus on delivering sustainable SEO growth that supports your overall business objectives.",
    ],
    cards: [
      {
        title: "Organic Lead Generation",
        icon: "/images/organic-lead-icn.png", // icon ka path daal dein
        text: "DevApp Grid helps businesses attract relevant prospects through effective organic search strategies designed to generate valuable leads.",
      },
      {
        title: "Website Optimization",
        icon: "/images/web-opt-icn.png", // icon ka path daal dein
        text: "We optimize your website for stronger search performance, faster experiences, better usability, and improved engagement.",
      },
      {
        title: "Quality Traffic",
        icon: "/images/quality-traffic-icn.png", // icon ka path daal dein
        text: "DevApp Grid focuses on attracting high-intent visitors who are more likely to engage with your products and services.",
      },
      {
        title: "Search Ranking",
        icon: "/images/search-ranking-icn.png", // icon ka path daal dein
        text: "Improve your search visibility with DevApp Grid's tailored SEO strategies built around your business goals and target audience.",
      },
    ],
  },

  about: {
    title: "Result-Driven SEO Company in  Los Angeles",
    paragraphs: [
      "DevApp Grid delivers comprehensive Search Engine Optimization services designed to improve online visibility and generate measurable business outcomes. Our SEO solutions cover every stage of the optimization process and are built around a strategic 360-degree approach.",
      "Our approach goes beyond simply improving rankings. We focus on building sustainable organic growth by understanding your business, analyzing your market, and identifying opportunities that can increase qualified traffic and conversions. DevApp Grid combines SEO with social media and digital marketing strategies to create a stronger and more consistent online presence.",
      "The Power of 360\u00b0 SEO: DevApp Grid takes a complete approach to SEO by combining on-page optimization, technical SEO, content development, authority building, local search, and social media integration. This comprehensive strategy helps create a website that performs effectively for both search engines and users while supporting long-term growth.",
    ],
    image: "/images/result-right-seo.jpg",
    imageAlt: "Results driven SEO services",
  },

  whyChoose: {
    title: "Boost Your Rankings with DevApp Grid",
    text: "Whether your objective is to increase online sales, strengthen your reputation, achieve better search rankings, or recover from an SEO penalty, DevApp Grid provides strategies tailored to your specific needs. Our SEO services are designed to improve website visibility, organic performance, and user engagement across competitive markets. DevApp Grid works with businesses in  Los Angeles, across Canada, and internationally to deliver practical, transparent, and measurable SEO solutions. Every business has different goals, audiences, and challenges, which is why our SEO specialists create customized strategies for each client. Our services can include keyword research, on-page optimization, technical SEO, content development, local SEO, link building, and performance analysis. By combining these elements, DevApp Grid helps businesses improve rankings, attract qualified traffic, generate leads, and build stronger customer relationships.",
    image: "/images/boost-your-raking-right.webp",
    imageAlt: "Boost your search rankings",
  },

  benefits: {
    title: "SEO Strategy Our  Los Angeles Team Follows",
    text: "We begin by understanding your business objectives, target audience, and competitive landscape before developing a customized SEO strategy. Our process includes a combination of proven optimization techniques such as:",
    points: [
      "Comprehensive Website Audit",
      "Competitor Research and Market Analysis",
      "High-Quality Link Building",
      "Google Analytics and Search Console Monitoring",
      "Strategic Keyword Research and Analysis",
      "On-Page SEO Optimization",
      "Engaging and Search-Friendly Content Creation",
      "Technical SEO Improvements",
    ],
  },

  services: {
    title: "Why Choose DevApp Grid for SEO Services in Los Angeles?",
    text: "DevApp Grid is a performance-focused SEO agency committed to helping businesses build sustainable search visibility. Our team combines strategic planning, technical expertise, content optimization, and data analysis to create SEO campaigns that support measurable business growth.",
    appTypes: [
      "DevApp Grid provides professional SEO services for businesses in  Los Angeles and beyond, helping websites improve their organic visibility and compete more effectively in search engine results.",
      "From startups and small businesses to established organizations, we create SEO strategies that align with your budget, objectives, and growth plans. Our team continuously follows changes in search algorithms and digital marketing trends to keep your strategy relevant.",
      "With a strong understanding of the  Los Angeles market, DevApp Grid develops localized strategies that help businesses reach the right customers. Our SEO solutions can include local search optimization, content strategies, technical improvements, and community-focused digital marketing.",
      "Our SEO methodology combines current industry practices with data-driven decision-making. We maintain transparent communication and provide measurable insights so you can understand the progress and impact of your SEO campaign.",
      "Our dedicated SEO specialists take time to understand your business and target market. We can also develop multilingual and locally focused SEO strategies to help  Los Angeles businesses connect with diverse audiences.",
    ],
    cards: [
      {
        title: "More Traffic",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid helps increase your website traffic by improving search visibility and attracting visitors who are genuinely interested in what your business offers.",
      },
      {
        title: "More Revenue",
        icon: '/images/android-app-consulting.png',
        text: "By attracting more qualified visitors and potential customers, DevApp Grid helps create more opportunities for conversions, sales, and improved return on investment.",
      },
      {
        title: "More Business Growth",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Increased visibility, qualified traffic, and stronger brand recognition can create new opportunities for sustainable business growth.",
      },
      {
        title: "More Leads",
        icon: '/images/app-iIntegration-icn.png',
        text: "Our SEO specialists focus on turning search visitors into qualified prospects by improving visibility, relevance, and the overall user journey.",
      },
      {
        title: "More Brand Awareness",
        icon: '/images/android-app-porting-icn.png',
        text: "DevApp Grid strengthens your online presence by helping your brand gain greater visibility and recognition within your target market.",
      },
      {
        title: "More Trust and Authority",
        icon: '/images/android-app-consulting.png',
        text: "Strong search visibility and a credible online presence can help position your business as a trusted authority in your industry.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const socialmedia: ServicePage = {
  hero: {
    h1: "Social Media Marketing",
    h2: "Tailored Social Media Strategies.",
    text: "DevApp Grid delivers result-driven social media marketing services designed to strengthen your online presence. Our dedicated social media experts create customized strategies that help your brand connect with the right audience, build meaningful engagement, increase visibility, and turn social interactions into valuable leads and sales.",
    points: [
      "Reach the right target audience",
      "Grow your social media following",
      "Build meaningful audience engagement",
      "45 minutes of complimentary consultation",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Unlock Your Digital Potential with DevApp Grid",
    text: "Welcome to DevApp Grid, your trusted digital marketing partner for building a stronger online presence. We combine creative thinking, strategic planning, audience insights, and data-driven methods to create campaigns that attract, engage, and convert. Our team works closely with you to understand your goals and develop digital strategies that support sustainable growth. Let us help you strengthen your brand, reach the right audience, and create meaningful results in the ever-changing digital landscape.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Social Media Marketing Services",
    paragraphs: [
      "A successful online business needs a reliable social media marketing partner that can improve visibility, attract qualified leads, increase engagement, and support sustainable business growth. At DevApp Grid, our experienced social media marketing professionals create customized strategies that help your brand connect with the right audience and build a stronger digital presence.",
      "DevApp Grid delivers professional social media marketing solutions for businesses looking to expand their reach, strengthen brand awareness, and achieve measurable results across digital platforms.",
    ],
    image: "/images/social-media-right.jpg",
    imageAlt: "Social media marketing services",
  },


  benefits: {
    title: "Our Social Media Marketing Strategy Involves",
    points: [
      "Researching and analysing your competitors.",
      "Developing a customized social media strategy.",
      "Creating, publishing, and managing engaging content.",
      "Planning and implementing social media campaigns.",
      "Developing effective tactics to increase reach and engagement.",
    ],
  },

  services: {
    title: "Why Choose DevApp Grid for SMO Services",
    text: "At DevApp Grid, we understand that valuable content and consistent engagement are essential for building a strong online brand. Our social media strategies combine creative content, audience insights, and platform-focused techniques to help your business reach a wider and more relevant audience.",
    appTypes: [
      "Our social media specialists focus on reaching relevant organic audiences, monitoring industry trends, and creating strategies aligned with your business goals and customer needs.",
      "We evaluate competitor activity across major social platforms to uncover opportunities and develop campaigns that give your brand a stronger and more distinctive digital presence.",
      "We use popular social platforms such as Facebook, Instagram, LinkedIn, YouTube, and other relevant channels to promote your brand, increase awareness, and connect with potential customers.",
    ],
    cards: [
      {
        title: "Organic Social Media Strategy",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "We optimize your social profiles, develop engaging content for consistent publishing, and select relevant hashtags to improve discoverability and audience engagement.",
      },
      {
        title: "Social Media Audit",
        icon: '/images/android-app-consulting.png',
        text: "We review your existing social media performance to identify strengths, gaps, and new opportunities for building your community and improving customer interactions.",
      },
      {
        title: "Paid Social Ads",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Our paid social campaigns can include audience research, creative development, campaign testing, and performance optimization to generate targeted engagement and measurable results.",
      },
      {
        title: "Influencer Marketing",
        icon: '/images/app-iIntegration-icn.png',
        text: "We identify suitable influencers within your industry, evaluate their audience and relevance, coordinate campaigns, and build relationships that support authentic brand promotion.",
      },
      {
        title: "Contests, Promotions, and Giveaways",
        icon: '/images/android-app-porting-icn.png',
        text: "Create exciting campaigns through contests, promotions, and giveaways that encourage participation, increase engagement, and keep your audience connected with your brand.",
      },
      {
        title: "Content Marketing",
        icon: '/images/android-app-consulting.png',
        text: "We create valuable and engaging content that supports your social media goals, including informative posts, blogs, announcements, visual content, and other materials designed to attract and retain your audience.",
      },
    ],
  },

  whyUs: {
    title: "Why Companies Partner With Us",
    text: "Businesses choose DevApp Grid for our commitment to delivering focused digital marketing solutions, transparent communication, dedicated expertise, and strategies designed around measurable business objectives. We work closely with our clients to create solutions that support long-term growth and meaningful results.",
    cards: [
      {
        title: "Transparency and Integrity",
        icon:'/images/transparency-Integrity-icn.png',
        text: "DevApp Grid follows a transparent approach where clients remain informed throughout the project. We maintain clear communication, provide regular updates, and keep every important stage of the process visible without unnecessary surprises.",
      },
      {
        title: "Dedicated Teams",
        icon:'/images/in-house-team.png',
        text: "Our dedicated professionals bring focused expertise to every project. DevApp Grid assigns skilled team members who understand your objectives and remain committed to delivering reliable solutions that support your business goals.",
      },
      {
        title: "Client Satisfaction",
        icon:'/images/bqd-icn.png.webp',
        text: "Your satisfaction is central to our approach. We use modern tools, proven methods, and flexible strategies to create secure, scalable, user-friendly, and effective digital solutions tailored to your requirements.",
      },
      {
        title: "Fixed Cost",
        icon:'/images/fixbg-icn-em.png',
        text: "Once the project scope and pricing are finalized, DevApp Grid maintains clear cost expectations. Our transparent pricing process helps you plan your investment without unexpected charges.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const payperclick: ServicePage = {
  hero: {
    h1: "Pay Per Click",
    h2: "Drive Qualified Leads and Attract the Right Audience to Your Website.",
    text: "Pay Per Click (PPC), also referred to as Search Engine Marketing, is an effective way to connect your business with customers who are actively searching for your products or services. At DevApp Grid, our experienced PPC specialists create focused campaigns designed to increase visibility, generate relevant traffic, and maximize conversions. With the right PPC strategy, your business can appear prominently in search results when potential customers are looking for what you offer.",
    points: [
      "Experienced PPC professionals",
      "Google Ads Campaign Management",
      "Performance-Driven PPC Advertising",
      "Targeted Paid Search Marketing",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Unlock Your Digital Growth with DevApp Grid",
    text: "DevApp Grid is a digital marketing partner focused on helping businesses build stronger online visibility and connect with the audiences that matter most. Through a combination of strategic planning, creative campaigns, and data-driven insights, we develop digital marketing solutions designed to attract, engage, and convert potential customers. Let our team support your business with practical strategies and measurable campaign performance. Get in touch with DevApp Grid and take the next step toward stronger digital growth.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Pay Per Click Services",
    paragraphs: [
      "Pay Per Click (PPC) is a powerful digital marketing strategy designed to bring immediate, relevant, and high-quality traffic to your website. Instead of attracting random visitors, PPC campaigns focus on reaching people who are actively searching for your products or services. With DevApp Grid's experienced PPC team managing your campaigns, you can increase online visibility, attract qualified prospects, and start generating valuable traffic shortly after your campaigns go live.",
      "If you are looking for a reliable Pay Per Click marketing partner, DevApp Grid delivers targeted campaigns, strategic optimization, and measurable results tailored to your business goals.",
    ],
    image: "/images/pay-per-click-right.jpg",
    imageAlt: "Pay per click services",
  },

  whyChoose: {
    title: "Why Does Your Business Need Pay Per Click?",
    text: "PPC advertising helps businesses reach specific audiences while improving the overall effectiveness of their online advertising efforts. It provides a direct way to connect with potential customers who are already interested in what you offer. A well-managed PPC campaign focuses on achieving a strong Return On Investment (ROI). You are charged when users interact with your advertisements, allowing you to control spending while measuring campaign performance and customer engagement. Pay Per Click advertising can accelerate online growth by increasing visibility, bringing qualified visitors to your website, supporting lead generation, and creating opportunities for higher conversions.",
    image: "/images/why-need.jpg",
    imageAlt: "Why your business needs pay per click",
  },

  benefits: {
    title: "PPC Campaign Services Help In",
    points: [
      "Generating targeted website traffic quickly",
      "Increasing qualified lead opportunities",
      "Launching measurable campaigns with easy performance tracking",
      "Supporting sales and conversion growth",
      "Expanding brand visibility and awareness",
    ],
  },

  services: {
    title: "Why Choose DevApp Grid for PPC Services?",
    text: "At DevApp Grid, our PPC specialists build focused advertising campaigns that help increase qualified leads, generate targeted website traffic, and support sustainable business growth. From Google Ads and Bing Ads to social advertising platforms, we use data-driven strategies to connect your brand with people actively searching for your products or services.",
    appTypes: [
      "Our PPC specialists develop and implement focused strategies based on your business objectives.",
      "Our trained PPC professionals manage campaigns with careful optimization to improve clicks, conversions, and overall advertising performance.",
      "DevApp Grid focuses on bringing relevant leads and high-intent traffic to your website while keeping your advertising investment efficient.",
      "We carefully manage your advertising budget and monitor key performance indicators to help maximize campaign efficiency and ROI.",
      "Our PPC team analyzes conversions, search terms, audience behavior, and campaign data to identify opportunities for better performance and quality traffic.",
    ],
    cards: [
      {
        title: "Keyword Research",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "We identify high-value search terms that align with your products, services, audience, and business goals. Our research helps build a targeted keyword strategy designed to attract relevant visitors and improve lead opportunities.",
      },
      {
        title: "PPC Optimization",
        icon: '/images/android-app-consulting.png',
        text: "We continuously refine bids, keywords, targeting, and campaign settings to improve advertising efficiency. Ongoing testing and optimization help reduce wasted spend while strengthening overall campaign performance.",
      },
      {
        title: "Remarketing",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Reconnect with visitors who have previously interacted with your website or advertising campaigns. Remarketing helps keep your brand visible to potential customers and encourages them to return when they are ready to take action.",
      },
      {
        title: "Ad Copy and Design",
        icon: '/images/app-iIntegration-icn.png',
        text: "Create compelling ad messaging that captures attention, communicates your value proposition, and encourages users to click. Our ad copy is developed around relevant keywords and your campaign objectives.",
      },
      {
        title: "Full PPC Audit",
        icon: '/images/android-app-porting-icn.png',
        text: "Our detailed PPC audits review campaign structure, targeting, keywords, bids, ad performance, and spending patterns. We identify areas for improvement and opportunities to make your campaigns more efficient and productive.",
      },
      {
        title: "Consulting and Reporting",
        icon: '/images/android-app-consulting.png',
        text: "Get clear reports and actionable insights into your PPC campaign performance. DevApp Grid provides ongoing analysis and guidance covering important metrics such as conversions, acquisition costs, advertising spend, and return on investment.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const productmarketsearch: ServicePage = {
  hero: {
    h1: "Product Market Research",
    h2: "We Turn Market Insights Into Smart Strategies And Measurable Growth.",
    text: "At DevApp Grid, we understand how valuable accurate market insights are for building a successful business. Our experienced product market research team conducts detailed and data-driven research to help you understand your customers, identify market opportunities, analyze competitors, and make confident decisions across B2B and B2C markets.",
    points: [
      "Industry-Focused Market Research Experts",
      "Tailored Research Solutions At Competitive Prices",
      "Actionable Insights To Support Better Business Decisions",
      "Flexible Research And Engagement Models",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Unlock Your Digital Potential with DevApp Grid",
    text: "Welcome to DevApp Grid, where strategic thinking, creative marketing, and data-driven insights come together to help businesses grow. We develop digital campaigns that strengthen your online presence, connect your brand with the right audience, and turn opportunities into measurable results. With a customer-focused approach and a commitment to innovation, we help businesses navigate the changing digital landscape and build lasting market success.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Product Marketing Company",
    paragraphs: [
      "DevApp Grid is a product marketing company delivering comprehensive B2B and B2C marketing solutions across industries such as technology, engineering, manufacturing, construction, healthcare, and more.",
    ],
    image: "/images/how-it-work.jpg",
    imageAlt: "Product marketing company",
  },

  whyChoose: {
    title: "Our Work",
    text: "At DevApp Grid, we create strategic marketing solutions that help products stand out, connect with the right audience, and build a strong digital presence. Our team combines market research, creative positioning, customer insights, and performance-focused strategies to develop campaigns that reflect your vision and communicate your brand story effectively. Our product marketing specialists create practical strategies designed to move your product forward. Whether you are launching a new product or expanding an existing one, DevApp Grid has experience developing marketing campaigns for businesses across healthcare, logistics, electronics, medical products, consumer goods, beauty, and other industries.",
    image: "/images/our-main-right.jpg",
    imageAlt: "Our product marketing work",
  },

  services: {
    title: "Why Choose DevApp Grid for Product Marketing Services?",
    text: "DevApp Grid helps businesses turn market opportunities into meaningful growth through research-driven and results-focused product marketing strategies. Choosing the right marketing partner can make a significant difference to your product\u2019s success. With our industry knowledge, customized strategies, and dedicated approach, DevApp Grid provides the expertise you need to strengthen your market position and achieve sustainable growth.",
    appTypes: [
      "Our deep understanding of product marketing helps businesses introduce, position, and promote their products effectively in competitive markets.",
      "Our B2B and B2C marketing specialists provide strategic guidance, market insights, and brand positioning tailored to your product and industry.",
      "We help businesses understand their customers, improve retention, and pursue growth opportunities through efficient and value-focused marketing services.",
      "We combine creativity, strategic thinking, and performance-focused marketing to help businesses unlock their potential and achieve measurable results.",
    ],
    cards: [
      {
        title: "Passion for Innovation",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our team combines marketing expertise with a strong passion for technology and innovation. We stay focused on industry trends, customer behavior, and emerging opportunities to help technology-driven businesses strengthen their market presence and accelerate growth.",
      },
      {
        title: "Tailored to Your Requirements",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid does not rely on one-size-fits-all marketing packages. We study your goals, audience, industry, and challenges before creating a customized strategy that delivers meaningful value and supports your specific business objectives.",
      },
      {
        title: "Your Success Is Our Goal",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid is committed to building long-term partnerships through strategies that generate real business value. We measure our efforts by the progress, visibility, engagement, and growth we help our clients achieve.",
      },
      {
        title: "We\u2019re Thorough",
        icon: '/images/app-iIntegration-icn.png',
        text: "Before developing your marketing strategy, we take time to understand your business, target audience, competition, goals, and challenges. This detailed approach allows us to create focused campaigns designed for sustainable growth.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const aimldevelopment: ServicePage = {
  hero: {
    h1: "AI ML Development Company in USA",
    h2: "Leverage the Power of AI for Your Business",
    text: "As a leading AI & ML development company, DevApp Grid helps businesses automate repetitive processes, streamline operations, overcome decision-making challenges, and build scalable AI solutions without interrupting existing workflows. From intelligent AI integration to end-to-end ML development, we create practical AI systems that work seamlessly with your current infrastructure, adapt to growing data requirements, and deliver measurable improvements across business operations and teams.",
    points: [
      "Strong Presence Across the USA",
      "Complete AI & ML Development Services",
      "Accelerated AI Solution Deployment",
      "Robust, Secure & Scalable Solutions",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Trusted AI ML Development Company in the USA",
    text: "The success of an AI initiative depends on how effectively the technology aligns with your existing processes, data, and business objectives. DevApp Grid is an AI & ML development company focused on transforming complex technology requirements into scalable, secure, and practical solutions. We create AI systems that work within your existing workflows, support business growth, and continuously improve as your data and operational needs evolve. Whether you are developing an AI-powered application from the ground up or enhancing an existing model, DevApp Grid provides complete development support from strategy through deployment.",
  },

stats: [
  { value: "10+", label: "Years of expertise", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Satisfied Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Focused Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Leading AI and ML Development Company",
    paragraphs: [
      "As a trusted AI and ML development company in USA, DevApp Grid helps businesses transform valuable data into actionable intelligence and lasting competitive advantages. Whether you require predictive analytics, intelligent automation, AI copilots, natural language solutions, or computer vision systems, we develop technology around your existing processes and business requirements rather than isolated AI experiments.",
      "From intelligent assistants and workflow automation to predictive analytics and advanced AI platforms, we engineer solutions built for reliable adoption, consistent performance, and measurable business value. As an AI & ML development services company, DevApp Grid emphasizes production-ready architecture, scalability, security, and long-term maintainability from the beginning.",
    ],
    image: "/images/Leading-AI-and-ML-Development-Company_1.webp",
    imageAlt: "Leading AI and ML development company",
  },

  whyChoose: {
    title: "AI Solutions Built Around Your Business Operations",
    text: "As a full-service AI & ML development company, DevApp Grid creates intelligent solutions that are engineered around your specific objectives rather than generic use cases. From machine learning pipeline architecture to enterprise model deployment, we develop every workflow, model, and integration to address a clear business challenge, improve productivity, or strengthen operational performance.",
    image: "/images/AI-Software-Development-Company-2.webp",
    imageAlt: "AI software development company",
  },


  process: {
    title: "Our Process for Customized AI/ML Development",
    text: "DevApp Grid follows a clear and collaborative development process designed to reduce uncertainty and keep every AI initiative aligned with your business objectives. From initial discovery and technical planning through deployment and continuous optimization, we provide structured support at every stage.",
    steps: [
      {
        title: "Discovery & Business Strategy",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by reviewing your current infrastructure, data environment, applications, and business processes. Our team identifies practical AI opportunities, defines measurable objectives, evaluates technical requirements, and creates a roadmap with clear priorities, milestones, and delivery expectations.",
      },
      {
        title: "Data Engineering & Pipeline Architecture",
        icon: '/svg/proces-icon-2.svg',
        text: "We establish reliable data pipelines that supply your AI applications with accurate, organized, and continuously refreshed information. Structured databases, APIs, third-party sources, documents, and other unstructured data are brought together into a dependable data foundation ready for analytics and machine learning.",
      },
      {
        title: "AI Model Development & Validation",
        icon: '/svg/proces-icon-3.svg',
        text: "Our ML specialists develop and train models against business-specific objectives such as forecasting accuracy, response-time improvement, process automation, cost reduction, or customer engagement. We test different approaches, validate results against real-world data, document performance, and refine the models until they satisfy the agreed requirements.",
      },
      {
        title: "System Integration and Deployment",
        icon: '/svg/proces-icon-4.svg',
        text: "We connect the completed AI solution with your existing APIs, web applications, mobile products, cloud platforms, and enterprise software through a carefully tested rollout. Before launch, we establish monitoring, alerting, rollback procedures, documentation, and deployment safeguards to ensure a stable production transition.",
      },
      {
        title: "Monitoring & Performance Enhancement",
        icon: '/svg/proces-icon-5.svg',
        text: "After deployment, we continuously monitor model accuracy, response times, data freshness, and overall system behavior. As usage and datasets evolve, we identify performance changes early, retrain models when required, and uncover opportunities to expand the value of your AI investment.",
      },
      {
        title: "Maintenance, Updates & Continuous Improvement",
        icon: '/svg/proces-icon-6.svg',
        text: "DevApp Grid provides ongoing support covering model enhancements, new features, security updates, performance reviews, and technical maintenance. We help your AI environment remain reliable and relevant as your business, technology stack, and data requirements continue to evolve.",
      },
    ],
  },

  services: {
    title: "AI/ML Development Services We Provide",
    text: "As a full-cycle AI/ML development company, DevApp Grid offers a broad range of AI and machine learning services covering consulting, product engineering, custom development, integration, deployment, monitoring, and ongoing optimization.",
    cards: [
      {
        title: "AI/ML Consultancy",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid helps organizations discover valuable AI opportunities, assess their data and technology readiness, plan implementation strategies, and establish a practical roadmap for AI adoption. Our consulting approach focuses on achievable use cases, scalable architecture, and measurable improvements in efficiency, revenue, and decision-making.",
      },
      {
        title: "AI/ML Product Engineering",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid engineers intelligent digital products built for performance, scalability, and continued evolution. We develop AI-powered SaaS platforms, predictive applications, recommendation engines, automation products, and other intelligent solutions that enhance user experiences while helping businesses operate more efficiently and prepare for future growth.",
      },
      {
        title: "AI/ML Generative AI Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid develops secure and business-focused generative AI applications that support content generation, customer engagement, knowledge management, workflow automation, and intelligent decision support. We design GenAI solutions around your data, security requirements, and business processes to improve productivity and create more personalized digital experiences.",
      },
      {
        title: "Smart AI/ML Assistants & Chatbots Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "We create intelligent AI assistants and chatbots for customer service, internal support, lead management, scheduling, knowledge access, and repetitive business tasks. DevApp Grid designs these conversational systems to provide faster responses, reduce manual workloads, and deliver consistent interactions across websites, mobile applications, and enterprise environments.",
      },
      {
        title: "AI/ML MVP Development",
        icon: '/images/android-app-porting-icn.png',
        text: "DevApp Grid helps businesses validate AI product concepts with focused MVP development before committing to a larger investment. We prioritize the core functionality, establish a working AI foundation, test market and user response, and create a clear path toward a scalable production solution.",
      },
      {
        title: "AI/ML Integration",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid integrates AI capabilities into existing CRMs, ERPs, SaaS platforms, mobile applications, web products, and enterprise environments. Our approach minimizes disruption while connecting intelligent functionality with the systems your teams already use, with careful attention to performance, security, scalability, and reliable data flow.",
      },
      {
        title: "AI/ML Voice Agent Solution",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our voice AI solutions enable natural conversations for customer support, appointment handling, service inquiries, lead engagement, and other voice-driven workflows. Using speech recognition, natural language processing, and intelligent response systems, DevApp Grid builds voice agents that improve accessibility, response speed, and operational efficiency.",
      },
      {
        title: "AIOps",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid uses AI and machine learning to help organizations manage complex IT environments more intelligently. Our AIOps solutions can identify anomalies, monitor system behavior, improve incident response, automate routine operations, and provide insights that support more reliable infrastructure performance.",
      },
      {
        title: "AI-as-a-Service (AIaaS)",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid enables businesses to incorporate the capabilities of modern foundation models into practical applications and workflows. We develop tailored AIaaS solutions for content generation, knowledge management, automation, customer engagement, and productivity while considering your security, integration, and scalability requirements.",
      },
      {
        title: "AI/ML Copilot Solution",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid develops custom AI copilots that assist teams with internal knowledge, customer support, sales activities, analytics, documentation, and everyday business workflows. These intelligent assistants are designed to reduce repetitive work, help employees access information faster, and support more efficient decision-making.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose DevApp Grid as Your Trusted AI Development Partner?",
    text: "Selecting an AI development partner is an important part of building a successful solution. DevApp Grid focuses on practical implementation, clear communication, scalable engineering, and long-term value. We develop AI systems that are designed to work within real business environments rather than relying on isolated experiments or unnecessary complexity.",
    cards: [
      {
        title: "Business-First AI Approach",
        icon:'/images/why-busin.webp',
        text: "We create AI solutions around clear business objectives, measurable results, practical workflows, and sustainable operational improvements.",
      },
      {
        title: "USA-Focused Collaboration",
        icon:'/images/why-focused.webp',
        text: "DevApp Grid supports businesses across the USA with responsive communication, structured project coordination, agile development practices, and collaboration designed to keep projects moving efficiently.",
      },
      {
        title: "Agile and Transparent Execution",
        icon:'/images/why-agile.webp',
        text: "Our development approach emphasizes regular communication, visible progress, defined milestones, collaborative planning, and transparent execution throughout the project lifecycle.",
      },
      {
        title: "Experienced AI Engineers",
        icon:'/images/why-ai-engineers.webp',
        text: "Our AI specialists, ML engineers, software architects, and technical consultants bring practical expertise across modern AI technologies, development frameworks, data environments, and industry-specific applications.",
      },
      {
        title: "Secure Development Process",
        icon:'/images/why-secure.webp',
        text: "DevApp Grid follows security-conscious development practices, protected infrastructure standards, controlled access procedures, and confidentiality measures to safeguard your business information, applications, and intellectual property.",
      },
      {
        title: "End-to-End Development Support",
        icon:'/images/why-end-to-end.webp',
        text: "DevApp Grid manages the complete AI development lifecycle, from initial strategy and MVP creation to integration, deployment, monitoring, maintenance, and ongoing optimization, providing continuous support as your solution evolves.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const generativeaidevelopment: ServicePage = {
  hero: {
    h1: "Generative AI Development Services in USA",
    h2: "Unlock the Potential of Generative AI for Your Business",
    text: "DevApp Grid provides generative AI development services in USA, creating intelligent solutions designed around your business data, technology environment, and operational goals. We develop tailored GenAI applications that integrate seamlessly into your workflows and deliver practical value beyond standard, off-the-shelf AI tools.",
    points: [
      "Business-Focused Solutions Built for Real-World Results",
      "Custom GenAI Models Powered by Your Business Data",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Transforming Businesses Through Generative AI Solutions",
    text: "At DevApp Grid, our AI specialists harness generative artificial intelligence to build intelligent applications that unlock new opportunities. By integrating advanced GenAI capabilities into your digital ecosystem, we help optimize operations, accelerate workflows, improve productivity, and create measurable business value. Here are some numbers that reflect our experience:",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Custom Generative AI Development Services",
    paragraphs: [
      "DevApp Grid provides custom generative AI development services built around your business goals and technical environment. We begin by examining your data pipelines, evaluating infrastructure readiness, and determining the most practical AI approach for your requirements before development begins.",
      "Our specialists cover the complete GenAI technology stack, including large language model selection, fine-tuning, retrieval-augmented generation, agentic AI workflows, multimodal applications, and enterprise integrations. We choose models such as GPT-4o, Llama, Mistral, Claude, or other suitable platforms according to accuracy, privacy, scalability, and budget requirements rather than following temporary technology trends.",
    ],
    image: "/images/AI-software-development-Company.webp",
    imageAlt: "Generative AI development services",
  },

  whyChoose: {
    title: "Enterprise Generative AI Development Services",
    text: "Enterprise organizations operate across complex technology environments, demanding compliance frameworks, large data ecosystems, and legacy platforms. DevApp Grid develops enterprise-grade generative AI solutions that fit into these environments instead of forcing businesses to replace them. Whether your infrastructure runs on AWS, Azure, GCP, or private systems, we build secure and scalable GenAI applications that integrate with your architecture while supporting your organization's governance and operational requirements.",
    image: "/images/AI-Software-Development-Company-2.webp",
    imageAlt: "Enterprise generative AI development services",
  },

  process: {
    title: "Our Custom Generative AI Development Process",
    text: "Successful GenAI initiatives begin with a clearly defined business objective and dependable data. DevApp Grid follows a structured development methodology that validates both before significant development investment begins.",
    steps: [
      {
        title: "Discovery & Use Case Definition",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business processes, challenges, data environment, and desired outcomes. Our team identifies practical areas where generative AI can improve productivity, reduce operational costs, or accelerate decision-making. We also evaluate technical feasibility and define measurable success criteria before recommending a development approach.",
      },
      {
        title: "Data Readiness & Infrastructure Review",
        icon: '/svg/proces-icon-2.svg',
        text: "Next, we examine the quality, structure, availability, and security of your data. DevApp Grid reviews existing pipelines and infrastructure and determines what is required for training, fine-tuning, inference, or retrieval-based AI systems. We establish dependable data workflows so the resulting application is built on accurate and accessible information.",
      },
      {
        title: "Model Selection, Fine-Tuning & Prototyping",
        icon: '/svg/proces-icon-3.svg',
        text: "We evaluate foundation models and select the technology that best matches your application's accuracy, performance, privacy, and cost requirements. Depending on the use case, we may implement fine-tuning, RAG, prompt optimization, or a combination of approaches. A working prototype is then created and evaluated with representative data before full-scale development begins.",
      },
      {
        title: "Integration & Deployment",
        icon: '/svg/proces-icon-4.svg',
        text: "Once the solution is validated, our engineers connect it with your existing applications and business systems, including CRMs, ERPs, portals, document platforms, and customer-facing products. We manage APIs, authentication, permissions, security, and performance optimization. Solutions can be deployed across AWS, Azure, GCP, private cloud, or other approved environments with complete technical documentation.",
      },
      {
        title: "Testing, Monitoring & Quality Assurance",
        icon: '/svg/proces-icon-5.svg',
        text: "Before release, we evaluate the AI system for response quality, factual accuracy, hallucinations, latency, security, edge cases, and overall reliability. After deployment, DevApp Grid can implement monitoring and analytics to track system behavior and user interactions. This allows issues to be identified early and provides the insights needed for continuous optimization.",
      },
      {
        title: "Ongoing Support, Maintenance & Iteration",
        icon: '/svg/proces-icon-6.svg',
        text: "Our relationship continues after launch with ongoing technical support, performance improvements, prompt optimization, model updates, retraining workflows, and new feature development. We use real-world usage data and feedback to identify opportunities for improvement. DevApp Grid remains available throughout the operational lifecycle so your generative AI platform can evolve alongside your business.",
      },
    ],
  },

  services: {
    title: "Generative AI Development Services We Offer",
    text: "DevApp Grid delivers end-to-end generative AI development capabilities, from initial strategy and experimentation through integration, deployment, and ongoing optimization. Each service is designed around practical business requirements and measurable outcomes.",
    cards: [
      {
        title: "GenAI Consulting & Development Services",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid helps organizations turn generative AI opportunities into practical implementation plans. We assess your objectives, technology environment, data readiness, and operational requirements to determine whether an LLM, RAG architecture, AI agent, or another approach is appropriate. You receive a clear roadmap covering architecture, development phases, estimated timelines, and implementation priorities, with our team available to support execution.",
      },
      {
        title: "Custom Generative AI App Development",
        icon: '/images/android-app-consulting.png',
        text: "Our development team creates focused generative AI applications tailored to your workflows and users. We begin with proof-of-concept development to test the technical approach and expected results, then build an MVP around the features that matter most. This approach enables practical user validation, faster iteration, and a controlled path toward a production-ready application.",
      },
      {
        title: "LLM Fine-Tuning & RAG Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "General-purpose language models provide broad capabilities, but business applications often require domain-specific knowledge. DevApp Grid fine-tunes suitable models using approved business data when customization is appropriate. When retrieval provides a better solution, we build RAG architectures that allow AI applications to securely access relevant documents, databases, and organizational knowledge at runtime.",
      },
      {
        title: "Generative AI Software Integration",
        icon: '/images/app-iIntegration-icn.png',
        text: "We integrate generative AI functionality into existing software platforms without disrupting established business operations. Our engineers can connect AI capabilities with CRM systems, ERP platforms, support applications, internal tools, and customer-facing products. The implementation covers APIs, authentication, permissions, data exchange, and security so the AI becomes a controlled extension of your existing technology environment.",
      },
      {
        title: "AI Agent & Workflow Automation",
        icon: '/images/android-app-porting-icn.png',
        text: "DevApp Grid develops intelligent AI agents capable of reasoning through tasks, using connected tools, interacting with APIs, and completing multi-step workflows. These systems can support research, information gathering, data processing, document generation, approval workflows, and other operational activities. We design agent architectures around your business rules and integrate the necessary orchestration, controls, and human oversight.",
      },
      {
        title: "Generative AI for Content & Document Intelligence",
        icon: '/images/android-app-consulting.png',
        text: "We create AI-powered document solutions that can understand, summarize, classify, extract, transform, and generate information from contracts, PDFs, emails, reports, research materials, and internal documentation. These solutions can be configured around your document formats and business rules to reduce manual processing and help teams access important information faster.",
      },
      {
        title: "Proof of Concept & MVP Development",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Before committing to a full-scale AI product, DevApp Grid can build a focused proof of concept or minimum viable product using representative data and workflows. This process helps validate technical feasibility, evaluate output quality, gather user feedback, and identify the capabilities required for production. A focused PoC can provide practical evidence that supports informed investment decisions and future development planning.",
      },
      {
        title: "Generative AI Maintenance & Model Operations",
        icon: '/images/android-app-consulting.png',
        text: "GenAI applications require continuous attention as models, data, user expectations, and business requirements change. DevApp Grid provides ongoing model operations including performance monitoring, prompt refinement, retraining workflows, usage analysis, troubleshooting, and feature improvements. Our maintenance services help keep your AI application reliable, relevant, secure, and aligned with evolving business needs.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose DevApp Grid for Generative AI?",
    text: "Businesses need more than access to AI technology. They need an experienced development partner that understands data, infrastructure, security, integration, and long-term product requirements. DevApp Grid brings these capabilities together to support practical generative AI initiatives.",
    cards: [
      {
        title: "Local Presence Across the USA",
        icon:'/images/Expert-AI-Professionals.webp',
        text: "DevApp Grid supports clients across the USA with a team structured for responsive communication and collaboration. Our approach makes it easier to coordinate workshops, technical discussions, project reviews, and ongoing support across relevant business hours. We work closely with stakeholders to understand their operating environment and translate business requirements into practical AI solutions.",
      },
      {
        title: "Proven AI Engineering Team",
        icon:'/images/Extensive-AI-Experience.webp',
        text: "Our team brings together AI engineers, machine learning specialists, data professionals, LLM developers, and MLOps expertise to address different parts of the GenAI development lifecycle. We focus on building systems that can operate within real business environments, with attention to performance, integration, maintainability, and long-term scalability.",
      },
      {
        title: "Complete IP Ownership",
        icon:'/images/Mission-Critical-Security.webp',
        text: "DevApp Grid structures project delivery so clients can retain ownership of the custom assets created for their solution, subject to the terms of the applicable agreement. This can include application code, project documentation, custom workflows, model configurations, and other agreed deliverables. Our goal is to provide businesses with a solution they can operate, maintain, and continue developing as their own technology asset.",
      },
      {
        title: "Security and Confidentiality",
        icon:'/images/End-to-End-AI-Development.webp',
        text: "Security and confidentiality are considered throughout the development lifecycle. DevApp Grid can work under appropriate confidentiality agreements and design architectures around your organization's security requirements. For applications involving sensitive information, we can support private or controlled deployment approaches that limit unnecessary exposure of business data and help align the AI solution with your internal security policies.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const aichatbotdevelopment: ServicePage = {
  hero: {
    h1: "AI Chatbot Development Services in USA",
    h2: "Create Intelligent Chatbots for Your Business",
    text: "Customers want quick, meaningful responses, while your business may not have the resources to provide support around the clock. DevApp Grid helps bridge that gap with AI chatbot development company solutions designed for real-world conversations. We build intelligent chatbots that go beyond basic FAQs to engage users, assist customers, and streamline business operations across websites, mobile apps, and enterprise platforms.",
    points: [
      "Tailored AI Solutions",
      "Natural User Interactions",
      "Advanced AI Expertise",
      "Reliable Ongoing Support",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Custom AI Chatbot Development Built Around Your Business",
    text: "Generic chatbots rarely deliver the results modern businesses expect. At DevApp Grid, we take a tailored approach to AI chatbot development. Our team builds each chatbot around your business data, customer journeys, operational requirements, and technology ecosystem. With expertise in NLP, LLMs, voice AI, and enterprise integrations, our AI chatbot developers create intelligent solutions that are practical, scalable, and continuously optimized after launch.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "A Trusted AI Chatbot Development Company Serving Businesses Across the USA",
    paragraphs: [
      "AI chatbot development in the USA has evolved far beyond basic question-and-answer tools. Businesses now need intelligent assistants that understand complex requests, access real-time business information, personalize interactions, and operate consistently across websites, applications, social platforms, and voice channels. As an AI development company USA businesses can work with, DevApp Grid develops solutions with these expectations in mind.",
      "Our AI chatbot solutions are built for performance, usability, security, and long-term scalability. From startups and growing businesses to large enterprises, we create conversational AI systems that help improve response times, automate repetitive support tasks, reduce operational expenses, and deliver better customer experiences.",
    ],
    image: "/images/AI-software-development-Company.webp",
    imageAlt: "AI chatbot developers",
  },

  whyChoose: {
    title: "Hire Dedicated AI Chatbot Developers for Your Business",
    text: "DevApp Grid's AI chatbot developers create intelligent, secure, and scalable conversational systems designed for real-world business operations. Whether you need a customer service assistant, sales chatbot, internal HR assistant, or fully customized conversational AI platform, our team develops solutions around your specific objectives. We train chatbots using relevant business data, connect them with your existing systems, and optimize the experience around the needs of your users.",
    image: "/images/AI-Software-Development-Company-2.webp",
    imageAlt: "Hire dedicated AI chatbot developers",
  },

  services: {
    title: "AI Chatbot Development Services We Provide",
    text: "DevApp Grid provides complete generative AI development services covering strategy, design, development, integration, deployment, and ongoing optimization. Our experienced chatbot specialists, NLP engineers, and integration experts work together to create solutions aligned with your business goals.",
    cards: [
      {
        title: "Chatbot Consulting",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Our consulting team evaluates your workflows, customer journeys, and automation opportunities to establish the right chatbot strategy. You receive a practical roadmap covering the chatbot type, technology stack, integration requirements, deployment approach, and expected performance objectives.",
      },
      {
        title: "Chatbot Conversation Design",
        icon: '/images/android-app-consulting.png',
        text: "We create natural and intuitive conversation experiences that reflect your brand voice and customer expectations. From intent recognition and contextual responses to fallback handling and human escalation, every dialogue is structured to make interactions simple, helpful, and engaging.",
      },
      {
        title: "Chatbot Architecture",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid designs flexible, API-driven chatbot architectures capable of supporting growing traffic and evolving business requirements. We use cloud technologies across AWS, Azure, and Google Cloud while incorporating appropriate security, reliability, scalability, and data protection controls.",
      },
      {
        title: "Custom AI Chatbot Development",
        icon: '/images/app-iIntegration-icn.png',
        text: "We build custom AI chatbots around your proprietary information, business processes, and customer needs. Whether you require a customer support assistant, internal knowledge bot, HR helpdesk, sales assistant, or industry-specific solution, our developers create conversational systems that solve real operational challenges.",
      },
      {
        title: "Chatbot Support & Maintenance",
        icon: '/images/android-app-porting-icn.png',
        text: "Our support services keep your chatbot accurate, secure, and reliable after launch. We handle model improvements, performance monitoring, platform updates, bug fixes, and feature enhancements as your business evolves. Flexible support options are available based on your ongoing requirements.",
      },
      {
        title: "Generative AI Chatbot Development",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid develops generative AI chatbots powered by advanced large language models such as GPT, LLaMA, Gemini, and other modern AI technologies. These solutions can understand context, manage multi-turn conversations, answer open-ended questions, and generate relevant responses for complex business scenarios.",
      },
      {
        title: "Chatbot Integration",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "We connect AI chatbots with business platforms such as Salesforce, HubSpot, Microsoft Dynamics, SAP, payment systems, helpdesk software, WhatsApp Business, Slack, and Teams. Integrated bots can retrieve relevant information, update records, and initiate workflows while maintaining secure access and controlled data exchange.",
      },
      {
        title: "Chatbot Testing & Deployment",
        icon: '/images/android-app-consulting.png',
        text: "Every chatbot is thoroughly evaluated before it reaches production. We perform functional checks, performance and load testing, conversation validation, edge-case testing, integration verification, and security assessments. After deployment, monitoring helps us identify issues quickly and maintain dependable performance across all supported channels.",
      },
    ],
  },

  whyUs: {
    title: "Why USA-Based Businesses Choose DevApp Grid for AI Chatbot Development",
    text: "AI chatbot providers may offer similar technologies, but successful implementation requires more than simply developing a chatbot. DevApp Grid combines technical expertise, strategic planning, secure engineering, and long-term support to help businesses achieve meaningful results.",
    cards: [
      {
        title: "Experienced AI Chatbot Developers",
        icon:'/images/Expert-AI-Professionals.webp',
        text: "Our team includes AI engineers, NLP specialists, LLM developers, and conversation designers with experience across industries such as healthcare, fintech, logistics, SaaS, and enterprise operations. We focus on building production-ready chatbot solutions that are designed to perform in real business environments.",
      },
      {
        title: "End-to-End Project Ownership",
        icon:'/images/Extensive-AI-Experience.webp',
        text: "DevApp Grid manages the complete chatbot lifecycle, from initial consultation and architecture through development, integration, testing, deployment, and ongoing maintenance. A dedicated team remains involved throughout the project, helping reduce communication gaps and keeping the final solution aligned with the original business objectives.",
      },
      {
        title: "Flexible Trial Period",
        icon:'/images/Mission-Critical-Security.webp',
        text: "DevApp Grid can provide a trial engagement so you can evaluate our development approach, communication, and technical capabilities before committing to a larger project. The trial gives your team an opportunity to validate the working relationship and ensure the proposed chatbot solution aligns with your expectations.",
      },
      {
        title: "Security-First AI Development",
        icon:'/images/End-to-End-AI-Development.webp',
        text: "Security is considered throughout the chatbot development lifecycle. Our solutions can incorporate strong encryption, OAuth-based authentication, JWT token management, role-based permissions, and detailed access controls. We also design solutions with applicable data protection and industry compliance requirements in mind to help safeguard business and customer information.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const llmintegration: ServicePage = {
  hero: {
    h1: "LLM Integration Services in USA",
    h2: "Seamlessly Integrate Large Language Models into Your Applications",
    text: "Integrating an LLM is more than simply connecting an AI model to your application. At DevApp Grid, we build reliable LLM solutions that work seamlessly with your infrastructure, business data, security requirements, and existing technology stack. As an experienced LLM integration company, we help businesses across healthcare, finance, logistics, SaaS, retail, and other industries bring AI into real-world workflows. Our specialists focus on secure architecture, dependable performance, and scalable deployments that are ready for production. No one-size-fits-all solutions, no unrealistic promises, just practical AI systems designed around your business goals.",
    points: [
      "Trusted LLM Expertise Across the USA",
      "Complete LLM Development & Integration Support",
      "Accelerated AI Solution Deployment",
      "Secure, Reliable & Scalable AI Architecture",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Why Businesses Choose DevApp Grid for LLM Development",
    text: "Choosing the right LLM development partner can directly impact your project timeline, investment, and long-term results. DevApp Grid combines years of software engineering experience with a dedicated AI team that understands the complete LLM technology stack. Our large language model development services span model selection, API integration, fine-tuning, retrieval architecture, intelligent automation, and continuous optimization. Each engagement is supported by experienced technical professionals who focus on solution quality, reliability, and measurable business outcomes. AI is not an add-on to our development process; it is an integral part of what we deliver.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Why DevApp Grid Is a Trusted LLM Development Company in the USA",
    paragraphs: [
      "DevApp Grid provides LLM development and AI integration solutions for startups, growing businesses, and enterprise organizations across the USA. Our engineers, data specialists, and AI architects work across the modern LLM ecosystem, including leading commercial models and open-source solutions that can be deployed within your own infrastructure. We take responsibility for the complete development lifecycle and remain involved beyond the initial launch, so your team is never left with an AI system it cannot maintain or extend.",
      "Our approach begins with your business objectives, data environment, users, and measurable success criteria. We then design, develop, test, deploy, and optimize the solution with clear communication throughout every stage. Our AI integration services are built to create dependable long-term value rather than temporary proof-of-concept demonstrations.",
    ],
    image: "/images/AI-software-development-Company.webp",
    imageAlt: "Trusted LLM development company",
  },

  whyChoose: {
    title: "The Operational Standards Behind Every DevApp Grid Engagement",
    text: "DevApp Grid combines technical expertise with a structured delivery process designed to keep every LLM project secure, maintainable, and transparent. We document key architecture and integration decisions, provide knowledge-transfer sessions for your internal team, and continue supporting the solution after launch. Security and privacy considerations are incorporated throughout the development lifecycle, with implementation aligned to the requirements of your industry and business environment.",
    image: "/images/AI-Software-Development-Company-2.webp",
    imageAlt: "LLM integration operational standards",
  },

  process: {
    title: "Our LLM Integration Process",
    text: "DevApp Grid follows a structured six-stage methodology for LLM integration, helping identify technical risks early, validate the solution before full development, and ensure the finished system meets agreed performance and business requirements.",
    steps: [
      {
        title: "Discovery & Requirements Planning",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by meeting with your business and technical stakeholders to understand the core use case, target users, existing technology environment, data sources, integration requirements, security expectations, and success measures. DevApp Grid reviews your current infrastructure and data landscape to identify opportunities, limitations, and potential risks before defining the recommended LLM strategy.",
      },
      {
        title: "Data Pipeline & Architecture Design",
        icon: '/svg/proces-icon-2.svg',
        text: "After the requirements are approved, our team creates the technical blueprint for the solution. This includes model selection, data ingestion and preparation, retrieval architecture, API structure, security controls, infrastructure planning, and integration points. If fine-tuning or custom model work is required, we also define the training data strategy, dataset requirements, evaluation methodology, and baseline model performance.",
      },
      {
        title: "Prototype & Proof of Value",
        icon: '/svg/proces-icon-3.svg',
        text: "Before moving into full-scale development, DevApp Grid creates a focused prototype around the highest-priority business requirement. This stage helps validate the selected model, response quality, retrieval performance, response time, and overall user experience. It also exposes data, integration, or technical challenges early so adjustments can be made before significant development resources are committed.",
      },
      {
        title: "Build, Integrate & Test",
        icon: '/svg/proces-icon-4.svg',
        text: "Once the architecture and prototype are approved, our development team builds the production solution in structured sprints. Every milestone goes through code review and functional validation. Integration testing covers the connection between the LLM and your existing applications, APIs, databases, authentication systems, and external platforms. Security measures such as access control, sensitive-data handling, and audit logging are implemented as part of the development process.",
      },
      {
        title: "Quality Assurance",
        icon: '/svg/proces-icon-5.svg',
        text: "Every completed LLM solution undergoes dedicated quality testing before release. Our QA team evaluates functional behavior, response consistency, edge cases, prompt injection risks, performance under load, and integration reliability. Where the project involves sensitive or regulated data, we also review the implementation against the applicable security and compliance requirements before the system moves toward production.",
      },
      {
        title: "Deployment, Monitoring & Optimization",
        icon: '/svg/proces-icon-6.svg',
        text: "DevApp Grid handles deployment across your preferred cloud, hybrid, or on-premise environment. After launch, we configure monitoring for response latency, token usage, error rates, output quality, system availability, and operational costs. Performance thresholds and alerts can be aligned with your internal service requirements. Our team can continue providing maintenance, improvements, model updates, and optimization support as your AI solution evolves.",
      },
    ],
  },

  services: {
    title: "LLM Integration Services We Provide",
    text: "From integrating a foundation model into an existing application to developing intelligent agents and enterprise AI workflows, DevApp Grid provides end-to-end LLM integration capabilities tailored to your business requirements.",
    cards: [
      {
        title: "Custom LLM API Integration",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid integrates leading foundation models into web, mobile, SaaS, and enterprise applications based on your functional and technical requirements. We evaluate models according to capabilities, response quality, pricing, throughput, and latency before implementation. Our integration work covers authentication, API orchestration, request routing, fallback strategies, rate-limit handling, token efficiency, monitoring, and cost controls to create a dependable production-ready LLM layer.",
      },
      {
        title: "RAG Development",
        icon: '/images/android-app-consulting.png',
        text: "Our retrieval-augmented generation solutions connect LLMs with your internal documents, databases, knowledge bases, and business content. We manage the complete RAG pipeline, including document processing, chunking, embeddings, vector storage, semantic retrieval, reranking, and response generation. DevApp Grid also establishes evaluation methods to measure retrieval relevance and answer quality, helping your AI deliver useful responses grounded in your own business data.",
      },
      {
        title: "Prompt Engineering & Optimization",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid develops structured prompt systems designed around specific business workflows and output requirements. We create reusable prompt templates, context structures, output constraints, and validation rules that improve consistency and reliability. Prompt versions can be maintained alongside evaluation datasets and regression testing, allowing teams to measure the effect of changes before they reach production. This service can be delivered independently or as part of a broader LLM integration project.",
      },
      {
        title: "LLM Fine-Tuning & Optimization",
        icon: '/images/app-iIntegration-icn.png',
        text: "When standard prompting and retrieval are not enough, DevApp Grid can adapt models to specialized business requirements through appropriate fine-tuning techniques. Our services can include supervised fine-tuning, parameter-efficient methods such as LoRA and QLoRA, dataset preparation, training workflows, evaluation, and inference optimization. We also consider quantization and model optimization when the project requires lower infrastructure costs, faster responses, or more efficient deployment.",
      },
      {
        title: "AI Chatbot & Virtual Assistant Development",
        icon: '/images/android-app-porting-icn.png',
        text: "We build intelligent chatbots and virtual assistants that connect with your business data, applications, knowledge bases, and operational workflows. These solutions can support customer service, lead qualification, product assistance, employee support, onboarding, and other business functions. DevApp Grid focuses on context-aware interactions, controlled responses, business-system integration, and measurable performance. Before launch, assistants are evaluated against representative use cases, and after deployment their accuracy, resolution rate, escalation frequency, and overall performance can be monitored and improved.",
      },
      {
        title: "Agentic Workflow Automation",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid develops AI-powered agents for business processes that require multiple steps, tools, and decision points. Agent workflows can incorporate tool calling, memory, workflow orchestration, error handling, human approvals, and detailed activity logging. We build solutions for practical use cases such as document processing, research assistance, operational analysis, customer workflows, content operations, and internal automation while keeping appropriate human oversight in place.",
      },
      {
        title: "Smart Multimodal Integration",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid connects LLMs with vision, speech, OCR, document-processing, and other AI capabilities to create unified multimodal workflows. These systems can process business documents, images, audio recordings, scanned files, and structured data while using LLM-based reasoning to generate useful outputs. We integrate the required AI components with your existing applications, storage platforms, and data sources to create practical automated workflows.",
      },
      {
        title: "Enterprise Data Security & Compliance",
        icon: '/images/android-app-consulting.png',
        text: "Security is incorporated into the architecture of every enterprise AI solution we develop. Depending on your requirements, DevApp Grid can implement sensitive-data detection and redaction, role-based access controls, encryption, secure retrieval, controlled model access, and comprehensive audit logging. For organizations operating under specific regulatory obligations, we design the AI integration around the applicable security, privacy, and compliance requirements from the beginning of the project.",
      },
      {
        title: "Conversational AI Systems",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "We create conversational AI experiences for websites, mobile applications, messaging channels, and internal platforms. These systems can connect with CRM, helpdesk, ERP, knowledge-base, and business applications to provide relevant responses and complete defined tasks. DevApp Grid can configure conversation logic, tone and persona controls, analytics, escalation paths, and performance tracking so the AI experience works naturally within your existing customer or employee technology ecosystem.",
      },
      {
        title: "Hire Dedicated LLM Developers",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid provides dedicated LLM developers who can work as an extension of your internal engineering team. Our professionals can participate in your development sprints, code reviews, technical discussions, and existing project workflows. Depending on your requirements, you can scale the team around specific phases such as integration, RAG development, prompt optimization, fine-tuning, or AI application development while maintaining continuity across the engagement.",
      },
    ],
  },

  whyUs: {
    title: "Why USA-Based Companies Choose DevApp Grid for LLM Integration",
    text: "DevApp Grid has built its AI development practice around experienced professionals, structured delivery processes, clear communication, and a focus on sustainable technology outcomes. Our approach is designed to help organizations move from an AI concept to a dependable production system while maintaining visibility and control throughout the engagement.",
    cards: [
      {
        title: "Specialized AI Engineering Team",
        icon:'/images/Expert-AI-Professionals.webp',
        text: "DevApp Grid brings together professionals with experience across LLM application development, machine learning, NLP, data engineering, AI architecture, and software integration. Our team is structured around the technical requirements of the project rather than treating AI as a secondary skill within a general software development engagement.",
      },
      {
        title: "Transparency-First Approach",
        icon:'/images/Extensive-AI-Experience.webp',
        text: "We keep project communication and technical decisions visible throughout the engagement. Architecture documentation, integration specifications, prompt configurations, evaluation results, deployment procedures, and relevant technical documentation can be provided as part of the delivery process. Your team receives the information needed to understand the solution and continue working with it after implementation.",
      },
      {
        title: "Security and Compliance by Design",
        icon:'/images/Mission-Critical-Security.webp',
        text: "Security considerations are addressed from the architecture stage rather than added after development. Depending on the project, DevApp Grid can incorporate data masking, sensitive-information controls, access management, encryption, audit logging, and secure model integration practices. For organizations with industry-specific requirements, the solution architecture can be designed around the relevant privacy, security, and regulatory expectations.",
      },
      {
        title: "Flexible Trial Engagement",
        icon:'/images/End-to-End-AI-Development.webp',
        text: "DevApp Grid can structure an initial engagement around a clearly defined scope, deliverables, and evaluation criteria so both teams can validate the working relationship before committing to a larger development phase. The initial period provides an opportunity to assess communication, technical execution, solution quality, and alignment with your project requirements while establishing a practical foundation for continued collaboration.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const computervisiondevelopment: ServicePage = {
  hero: {
    h1: "Computer Vision Development Services",
    h2: "Leverage the Power of Computer Vision to Enhance Your Applications",
    text: "At DevApp Grid, we deliver intelligent computer vision development services that turn visual information into actionable business insights. Our AI-powered solutions help automate image and video processing, identify objects and patterns, analyze documents, and monitor operations with greater speed and precision. From building innovative computer vision applications from the ground up to enhancing existing workflows, our team creates secure, scalable, and high-performance solutions aligned with your business objectives.",
    points: [
      "Advanced Image & Video Processing",
      "Intelligent Object Recognition & Tracking",
      "Easy Integration With Business Applications",
      "Secure Architecture & Flexible Scalable Deployment",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Develop Computer Vision Solutions Aligned With Your Business Needs",
    text: "At DevApp Grid, we create computer vision solutions around your data, infrastructure, workflows, and long-term objectives. Our team goes beyond model development by supporting integration, validation, deployment, and continuous improvement. From healthcare and retail to manufacturing, logistics, and security, we design dependable vision systems that solve practical business challenges. Our focus is on delivering technology that is measurable, maintainable, and ready for real-world use.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Satisfied Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Reliable Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Work With a Reliable Computer Vision Development Company in the USA",
    paragraphs: [
      "DevApp Grid works with business leaders, technology teams, and operations managers who need computer vision solutions that can move from concept to dependable production. We begin by reviewing your data, infrastructure, and objectives, then establish practical performance targets and a development roadmap. Our team remains involved throughout implementation, testing, deployment, and optimization so your solution continues to perform after launch.",
      "Our computer vision development services span data preparation, model engineering, MLOps, system integration, cloud deployment, and ongoing optimization. We prioritize secure development practices, clear communication, and scalable architectures that can adapt as your business evolves. With DevApp Grid, you get a technology partner focused on practical outcomes, dependable delivery, and long-term value.",
    ],
    image: "/images/AI-software-development-Company.webp",
    imageAlt: "Computer vision software development services",
  },

  whyChoose: {
    title: "Custom Computer Vision Software Development for Modern Enterprises",
    text: "DevApp Grid engineers create complete computer vision systems designed around measurable business requirements. Whether you need automated quality inspection, intelligent document processing, medical image analysis, retail analytics, or real-time visual monitoring, we develop solutions that match your technical environment and compliance needs. Our approach combines model engineering with application development, testing, integration, and production readiness. Each solution is evaluated against realistic operating conditions so your team receives technology that can perform reliably at scale.",
    image: "/images/AI-Software-Development-Company-2.webp",
    imageAlt: "Custom computer vision software development",
  },

  process: {
    title: "Our Computer Vision Development Process",
    text: "DevApp Grid follows a structured six-stage development approach that keeps your project focused, transparent, and prepared for real-world deployment. Each phase is designed to reduce technical risk and create measurable progress toward your business goals.",
    steps: [
      {
        title: "Discovery & Assessment",
        icon: '/svg/proces-icon-1.svg',
        text: "DevApp Grid begins by learning how your business operates and what you need the vision system to accomplish. We review available images and video, camera hardware, data quality, infrastructure, and performance expectations. Together, we establish practical targets for accuracy, response time, scalability, and cost. The result is a defined technical scope and implementation roadmap with clear priorities.",
      },
      {
        title: "Data Strategy & Preparation",
        icon: '/svg/proces-icon-2.svg',
        text: "Our team examines your datasets, finds missing information, establishes annotation standards, and prepares a reliable data workflow. We organize labeling, validation, augmentation, and dataset splitting so every model receives quality training material. Careful preparation at this stage helps improve model consistency and reduces unexpected performance issues when the solution moves into production.",
      },
      {
        title: "Model Development & Experimentation",
        icon: '/svg/proces-icon-3.svg',
        text: "We develop and compare suitable computer vision architectures based on your use case, dataset, and performance goals. Our engineers evaluate accuracy, speed, resource consumption, and difficult edge cases throughout experimentation. You receive clear progress updates and meaningful performance results at each milestone, giving your team visibility into how the model is evolving before integration begins.",
      },
      {
        title: "Integration & System Connectivity",
        icon: '/svg/proces-icon-4.svg',
        text: "After validating the model, DevApp Grid connects it with your existing applications, databases, devices, and operational tools. We build the required APIs, configure workflows and notifications, and test the solution within realistic operating conditions. For edge deployments, we also consider camera configuration, hardware capabilities, connectivity, and response times to ensure the complete system works smoothly in its intended environment.",
      },
      {
        title: "Deployment & Go-Live",
        icon: '/svg/proces-icon-5.svg',
        text: "DevApp Grid prepares your computer vision solution for production through controlled releases, practical validation, and continuous monitoring during launch. We can begin with a staged rollout or shadow deployment alongside existing processes to verify performance before full adoption. Our team supports the transition so your staff can understand the system and confidently incorporate it into everyday operations.",
      },
      {
        title: "Monitoring, Optimization & Ongoing Support",
        icon: '/svg/proces-icon-6.svg',
        text: "Our support continues after launch with performance tracking, data-drift analysis, optimization, and planned model improvements. DevApp Grid can monitor important metrics, identify changes in data quality, and recommend updates when business requirements or operating conditions evolve. This ongoing approach helps keep your computer vision system accurate, efficient, and useful as your organization grows.",
      },
    ],
  },

  services: {
    title: "Computer Vision Development Services and Solutions We Provide",
    text: "DevApp Grid supports the complete computer vision lifecycle, from technical planning and prototyping to software development, integration, deployment, and long-term optimization.",
    cards: [
      {
        title: "Computer Vision Consulting",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "DevApp Grid helps organizations determine where computer vision can create meaningful value. Our consultants review your business objectives, available visual data, equipment, infrastructure, and technical constraints before recommending an approach. We outline practical opportunities, expected requirements, implementation considerations, and potential challenges so you can make informed technology decisions before investing in development.",
      },
      {
        title: "Computer Vision Software Development",
        icon: '/images/android-app-consulting.png',
        text: "Our team develops complete computer vision applications, including model pipelines, inference services, APIs, interfaces, dashboards, and supporting infrastructure. We use established computer vision and machine learning technologies to create solutions that integrate with your existing environment. Whether you need an intelligent inspection application, visual analytics platform, or automated recognition system, DevApp Grid focuses on reliable performance, maintainable code, and smooth production integration.",
      },
      {
        title: "Custom Computer Vision Product Development",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Have a product concept that depends on visual intelligence? DevApp Grid can turn the idea into a purpose-built computer vision product designed around your customers and operational requirements. We help define the technical architecture, select appropriate model approaches, develop the application, and prepare it for scale. From intelligent edge solutions to cloud-based platforms and specialized SaaS products, we create computer vision technology tailored to your product vision.",
      },
      {
        title: "Computer Vision System Integration",
        icon: '/images/app-iIntegration-icn.png',
        text: "DevApp Grid connects computer vision capabilities with the systems your organization already uses, including enterprise applications, operational platforms, databases, and industrial equipment. We manage APIs, data exchange, workflow triggers, notifications, and system responses so visual insights become useful business actions. The integrated solution can automatically update records, generate alerts, support decisions, and provide real-time information without requiring major changes to established processes.",
      },
      {
        title: "PoC & Feasibility Prototyping",
        icon: '/images/android-app-porting-icn.png',
        text: "A proof of concept can help you determine whether a computer vision idea is technically and commercially practical before a larger investment. DevApp Grid tests the core approach using representative data, establishes initial performance benchmarks, evaluates challenging scenarios, and creates a functional prototype. This gives your stakeholders something tangible to review and provides the technical evidence needed to make confident decisions about the next stage of development.",
      },
      {
        title: "MLOps & Deployment",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid builds the operational foundation required to keep computer vision models dependable after deployment. Our MLOps capabilities include model versioning, automated pipelines, monitoring, retraining workflows, containerized deployments, performance tracking, and cloud or on-premise infrastructure. We design systems that can respond to changing data, evolving business requirements, and increasing workloads while reducing the amount of manual maintenance required from your internal team.",
      },
      {
        title: "Computer Vision Data Services",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "High-quality data is essential for building dependable computer vision systems. DevApp Grid supports data collection planning, image and video annotation, labeling quality control, dataset augmentation, and synthetic data strategies. Our workflows can accommodate tasks such as object detection, image classification, segmentation, keypoint annotation, and other domain-specific requirements, helping create datasets that support accurate and consistent model training.",
      },
      {
        title: "Computer Vision Model Optimization",
        icon: '/images/android-app-consulting.png',
        text: "If an existing vision model needs better accuracy, lower latency, or reduced infrastructure costs, DevApp Grid can optimize it for production. We evaluate the model, identify performance bottlenecks, and apply techniques such as model compression, quantization, pruning, hardware-specific tuning, and targeted retraining. Our goal is to improve efficiency without unnecessarily replacing the work you have already completed, making your existing computer vision investment more practical for real-world use.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose DevApp Grid for AI Computer Vision Development Services?",
    cards: [
      {
        title: "Experienced Computer Vision Engineers",
        icon:'/images/Expert-AI-Professionals.webp',
        text: "DevApp Grid brings together engineers with practical experience across computer vision, machine learning, software engineering, and system integration. Our team focuses on building solutions that can operate reliably beyond development environments and controlled demonstrations. We consider performance, maintainability, infrastructure, and real operational requirements from the beginning so your project is designed with production use in mind.",
      },
      {
        title: "Transparent Development Approach",
        icon:'/images/Extensive-AI-Experience.webp',
        text: "DevApp Grid keeps project communication straightforward from planning through delivery. You receive clear milestones, progress updates, technical discussions, and performance results throughout the engagement. We explain model behavior, testing outcomes, limitations, and implementation decisions in practical terms so your stakeholders can understand the progress and make informed decisions at every stage.",
      },
      {
        title: "Secure & NDA-Protected Development",
        icon:'/images/Mission-Critical-Security.webp',
        text: "DevApp Grid treats your business information, datasets, source code, models, and product concepts as confidential project assets. We can work under appropriate confidentiality agreements and follow secure development practices throughout the engagement. Your intellectual property remains protected while our team works on the technology required to support your business objectives.",
      },
      {
        title: "End-to-End Project Ownership",
        icon:'/images/End-to-End-AI-Development.webp',
        text: "DevApp Grid can support the complete computer vision lifecycle rather than focusing on model development alone. From data preparation and model engineering to application integration, deployment, monitoring, and optimization, our team can manage the connected technical pieces of your solution. This provides a consistent development experience and a clear point of accountability as your computer vision system moves from an initial concept to long-term production use.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const salesforcedevelopmentcompany: ServicePage = {
  hero: {
    h1: "Salesforce Development Company",
    h2: "Custom Salesforce Solutions for Your Business",
    text: "Salesforce has transformed the way modern businesses manage customer relationships, streamline operations, and drive sustainable growth. At DevApp Grid, we specialize in harnessing the power of Salesforce to create smarter, more efficient solutions tailored to your business needs. Backed by extensive expertise and a results-driven approach, our team helps businesses optimize Salesforce functionality, improve productivity, and build scalable solutions that deliver measurable value.",
    points: [
      "10+ years of Salesforce expertise",
      "160+ dedicated development hours",
      "Reliable and timely project delivery",
      "98%+ client satisfaction and retention",
      "Transparent communication and seamless collaboration",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Enhancing Business Experiences with Salesforce",
    text: "Today\u2019s digital landscape places customer experience and operational efficiency at the heart of business success. Salesforce empowers organizations to manage customer information, automate workflows, and strengthen collaboration through a unified platform. At DevApp Grid, we combine Salesforce expertise with a practical, business-focused approach to create solutions that improve productivity, simplify processes, and help organizations achieve long-term growth.",
  },

stats: [
  { value: "10+", label: "Years of expertise", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Satisfied Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Salesforce Development Services: Unlocking Greater Business Value",
    paragraphs: [
      "DevApp Grid's Salesforce Development Services are designed to help organizations get more from their Salesforce ecosystem. Since every business has different workflows, data requirements, and operational goals, standard Salesforce features may not always provide the exact functionality you need. Our experienced developers build customized solutions that extend the platform and align it with your unique business processes.",
      "From straightforward automation and workflow enhancements to sophisticated applications and connected enterprise systems, DevApp Grid delivers Salesforce solutions built around real-world business requirements. Our team works across Salesforce technologies and Clouds, including CPQ, Field Service, Sales Cloud, Service Cloud, and Salesforce Industries, creating flexible solutions that improve efficiency, visibility, and customer engagement.",
    ],
    image: "/images/salesforce-development-services.webp",
    imageAlt: "Salesforce development services company USA",
  },

  whyChoose: {
    title: "Salesforce Certified Specialists at Your Service",
    text: "DevApp Grid brings together Salesforce professionals with expertise across administration, application development, platform architecture, data management, integration, analytics, marketing automation, and other Salesforce capabilities. Our diverse technical knowledge enables us to address complex requirements and build solutions that are scalable, secure, and aligned with your business objectives.",
    image: "/images/why-choose-us-cl.jpg",
    imageAlt: "Why choose DevApp Grid",
  },

  highlights: {
    title: "Why Choose DevApp Grid as Your Salesforce Development Partner",
    items: [
      {
        title: "Complete Salesforce Service Coverage",
        text: "We provide a full range of Salesforce solutions, from consulting and implementation to development, integration, optimization, and ongoing support.",
      },
      {
        title: "Experienced Salesforce Specialists",
        text: "Our dedicated team brings strong technical knowledge and practical Salesforce experience to every project, helping businesses achieve reliable outcomes.",
      },
      {
        title: "Collaborative Partnership",
        text: "We work closely with our clients throughout the engagement, maintaining clear communication and aligning every stage of development with business priorities.",
      },
      {
        title: "Cross-Industry Knowledge",
        text: "Our experience across finance, insurance, retail, healthcare, technology, and other sectors enables us to build solutions around industry-specific requirements.",
      },
      {
        title: "Broad Salesforce Expertise",
        text: "Our capabilities cover Sales Cloud, Service Cloud, Marketing Cloud, Experience Cloud, Pardot, Field Service, Einstein Analytics, MuleSoft, and other Salesforce technologies.",
      },
    ],
    text: ""
  },

  process: {
    title: "The DevApp Grid Salesforce Development Process",
    text: "",
    steps: [
      {
        title: "Business Requirements Analysis",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business goals, workflows, users, and technical requirements to establish a clear Salesforce project scope and implementation roadmap.",
      },
      {
        title: "Team Structure Planning",
        icon: '/svg/proces-icon-2.svg',
        text: "After reviewing the project objectives, we assign the right combination of Salesforce consultants, developers, architects, and specialists to support your requirements.",
      },
      {
        title: "Solution Architecture Planning",
        icon: '/svg/proces-icon-3.svg',
        text: "Our architects define the Salesforce solution structure, integration approach, data model, automation strategy, and technical roadmap before development begins.",
      },
      {
        title: "Development and Quality Testing",
        icon: '/svg/proces-icon-4.svg',
        text: "Our developers build and test the Salesforce solution using Apex, Lightning, Visualforce, JavaScript, and related technologies while integrating external platforms and tailoring functionality to your workflows.",
      },
      {
        title: "Technical Review and Validation",
        icon: '/svg/proces-icon-5.svg',
        text: "We review the completed solution against functional requirements, performance expectations, security standards, timelines, and budget to ensure everything is ready for deployment.",
      },
      {
        title: "Deployment and Ongoing Support",
        icon: '/svg/proces-icon-6.svg',
        text: "Once the solution is approved, we handle deployment, provide documentation and user guidance, and continue supporting your team to ensure a smooth transition and dependable Salesforce performance.",
      },
    ],
  },

  services: {
    title: "Transform Your Business with DevApp Grid Salesforce Services",
    text: "DevApp Grid partners with businesses from initial planning through deployment and beyond, delivering Salesforce solutions that are aligned with operational goals, customer expectations, and long-term growth plans.",
    cards: [
      {
        title: "Salesforce Consulting",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Whether you are adopting Salesforce for the first time or improving an existing environment, our consultants assess your goals and recommend practical strategies for implementation, customization, and long-term optimization.",
      },
      {
        title: "Salesforce Implementation",
        icon: '/images/android-app-consulting.png',
        text: "DevApp Grid manages complete Salesforce implementations, covering solution architecture, data migration, integrations, automation, configuration, user adoption, and post-launch assistance across Salesforce Clouds.",
      },
      {
        title: "Salesforce Integration",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Connect Salesforce with your existing business applications through robust integration solutions that improve data flow, reduce manual effort, and create a unified technology environment.",
      },
      {
        title: "Salesforce Optimization",
        icon: '/images/app-iIntegration-icn.png',
        text: "Improve the efficiency of your Salesforce environment with targeted audits, automation, customization, reporting improvements, workflow enhancements, user enablement, and performance optimization.",
      },
      {
        title: "Legacy CRM Migration",
        icon: '/images/android-app-porting-icn.png',
        text: "Move from outdated CRM platforms to Salesforce with confidence. Our migration approach focuses on accurate data transfer, system continuity, minimal disruption, and effective use of Salesforce capabilities.",
      },
      {
        title: "Salesforce Support & Maintenance",
        icon: '/images/android-app-consulting.png',
        text: "Keep your Salesforce platform secure, stable, and productive with continuous maintenance and expert assistance. DevApp Grid helps monitor performance, resolve issues, manage enhancements, and support evolving business requirements.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Choose DevApp Grid for Salesforce Development",
    cards: [
      {
        title: "Proven Salesforce Experience",
        icon:"/images/Agile-Methodology.png",
        text: "Our experienced team understands the Salesforce ecosystem and applies proven development practices to deliver solutions that create meaningful business value.",
      },
      {
        title: "Flexible Scalability",
        icon:"/images/Skilled-Python-Programmers.png",
        text: "Our development resources can adapt to projects of different sizes and complexities, providing the right level of expertise as your Salesforce requirements evolve.",
      },
      {
        title: "Clear Communication",
        icon:"/images/Premium-Code-Quality.png",
        text: "We maintain transparent communication throughout the engagement, keeping stakeholders informed and ensuring smooth collaboration from planning through delivery.",
      },
      {
        title: "Broad Industry Knowledge",
        icon:"/images/Adherence-to-Project-Timeline.png",
        text: "Our team understands the diverse requirements of industries including finance, insurance, healthcare, retail, automotive, technology, and other business sectors.",
      },
      {
        title: "Faster Time to Market",
        icon:"/images/Skilled-Python-Programmers.png",
        text: "Our streamlined development approach helps accelerate Salesforce delivery while balancing custom functionality with reliable platform capabilities and your specific business priorities.",
      },
      {
        title: "Strong Security Practices",
        icon:"/images/Faster-Turnaround-Time.png",
        text: "DevApp Grid places strong emphasis on data protection, access controls, platform security, and reliable development practices to help safeguard your Salesforce environment and business information.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const microsoftpowerbiconsultancycompany: ServicePage = {
  hero: {
    h1: "DevApp Grid Microsoft Power BI Consultancy Company",
    h2: "Custom Power BI Solutions for Your Business",
    text: "DevApp Grid delivers powerful Microsoft Power BI solutions designed to help businesses turn complex data into meaningful insights. Our experienced Power BI professionals specialize in data integration, processing, visualization, and analysis, creating intuitive dashboards and reports that support smarter business decisions. We provide scalable business intelligence services for startups, small and medium-sized businesses, and large enterprises, tailored to their unique goals and requirements.",
    points: [
      "Microsoft Power BI Consulting",
      "Microsoft Power BI Implementation",
      "Power BI Dashboard & Report Development",
      "Power BI Customization & Optimization",
      "Power BI Advanced Data Analytics",
      "Power BI Embedded Solutions",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Empower Your Business With Intelligent Data To Reach New Heights",
    text: "Discover smarter business intelligence with DevApp Grid and unlock the full potential of Microsoft Power BI development. As a trusted Power BI consulting company, we help organizations transform complex information into clear, actionable insights. Our specialists combine advanced analytics, strategic thinking, and technical expertise to build Power BI solutions that align with your business objectives and deliver measurable value.",
  },

stats: [
  { value: "10+", label: "Years of experience", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Happy Clients World Wide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Hours Invested", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Best Quality Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Looking for Expert Power BI Developers?",
    paragraphs: [
      "Looking for an experienced Power BI developer who can understand your business requirements and deliver cost-effective solutions? DevApp Grid brings together skilled professionals with strong expertise in data analysis, visualization, dashboard creation, and business intelligence. Our developers work across different industries, allowing them to quickly understand your challenges and build solutions around your specific objectives. They use Power BI capabilities effectively to turn complex datasets into clear reports and meaningful insights.",
      "When you hire Power BI developers from DevApp Grid, you gain access to dedicated data analytics expertise and dependable technical support. Our professionals collaborate closely with your internal team, maintaining quality, efficiency, and budget awareness throughout the engagement. Let us help you turn your data into a powerful tool for confident, data-driven decisions.",
    ],
    image: "/images/power-bI-developers.jpg",
    imageAlt: "Power BI developers",
  },

  whyChoose: {
    title: "Why Choose DevApp Grid for Power BI Development?",
    text: "DevApp Grid is committed to helping organizations make better use of their data through reliable Power BI development and consulting services. Our experienced specialists understand modern data environments, development practices, and business intelligence requirements, enabling us to create solutions that address real-world challenges. We stay closely connected with our clients throughout every engagement, adapting our approach as their business requirements evolve and ensuring the final solution supports their long-term goals. At DevApp Grid, transparent communication is an essential part of our development approach. We provide regular updates and maintain clear collaboration from planning through delivery, regardless of your location. Our focus on quality, flexibility, and client satisfaction makes us a dependable choice for businesses seeking Power BI expertise. Leverage the capabilities of Power BI consulting and transform your business data into actionable intelligence. With DevApp Grid, you can build a stronger foundation for faster, smarter, and more informed business decisions.",
    image: "/images/Devapp-for-power-bI-developments.jpg",
    imageAlt: "DevApp Grid for Power BI development",
  },

  process: {
    title: "The DevApp Grid Power BI Development Process",
    text: "At DevApp Grid, we use a clear and systematic Power BI development methodology to create reliable, scalable, and business-focused solutions. Every stage is carefully planned to align the final product with your objectives and expectations.",
    steps: [
      {
        title: "Requirements Definition",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by gaining a detailed understanding of your business goals, data environment, reporting requirements, and expected outcomes. Our team identifies the key data sources, stakeholders, KPIs, and functionality needed for the Power BI solution. This initial stage establishes a clear project direction and ensures that every development decision is aligned with your business objectives.",
      },
      {
        title: "Team Composition Offer",
        icon: '/svg/proces-icon-2.svg',
        text: "After establishing the project scope, we build a specialized team based on the complexity and requirements of your Power BI initiative. Our professionals may include Power BI developers, data analysts, solution architects, and project managers. Each member brings relevant expertise to the engagement, creating a collaborative team focused on delivering your desired business outcomes.",
      },
      {
        title: "Architecture Design",
        icon: '/svg/proces-icon-3.svg',
        text: "With the project requirements and team finalized, we design the technical architecture of your Power BI environment. This includes planning the data model, reporting structure, visualizations, integrations, security requirements, and overall system framework. We focus on creating an architecture that is efficient, scalable, secure, and capable of supporting your current and future business intelligence needs.",
      },
      {
        title: "Development and Testing",
        icon: '/svg/proces-icon-4.svg',
        text: "Once the architecture is approved, our Power BI specialists begin building the solution using appropriate development practices and technologies. We create dashboards, reports, data models, calculations, integrations, and other required components according to the agreed specifications. Every component goes through detailed testing to verify accuracy, performance, usability, and reliability before the solution moves forward.",
      },
      {
        title: "Technical Validation",
        icon: '/svg/proces-icon-5.svg',
        text: "Before deployment, our team performs a detailed technical review of the completed Power BI solution. We evaluate the architecture, data models, reports, calculations, security configuration, performance, and testing results against the agreed requirements. This validation stage helps identify potential issues and ensures the solution is stable, secure, scalable, and ready for production use.",
      },
      {
        title: "Launching and Support",
        icon: '/svg/proces-icon-6.svg',
        text: "After successful validation and final approval, we deploy the Power BI solution into the production environment. DevApp Grid ensures a smooth transition by providing the required documentation, user guidance, and implementation support. Our relationship continues after launch through ongoing maintenance, troubleshooting, performance optimization, and technical assistance to keep your Power BI environment delivering long-term value.",
      },
    ],
  },

  services: {
    title: "Power BI Development Services from DevApp Grid",
    text: "DevApp Grid delivers comprehensive Microsoft Power BI development services that help organizations turn business data into actionable intelligence. From custom dashboards and enterprise reporting to advanced analytics and ongoing support, our solutions are designed around your operational goals and data requirements.",
    appTypes: [
      "Sales Performance Analytics",
      "Financial Reporting and Analysis",
      "Operational Efficiency Dashboards",
      "Customer Insights and Segmentation",
      "Supply Chain Optimization",
    ],
    cards: [
      {
        title: "Custom Power BI Solutions",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Every organization has different data challenges and reporting objectives. DevApp Grid develops customized Power BI solutions around your workflows, KPIs, and business priorities, helping you gain relevant insights while maximizing the value of your analytics investment.",
      },
      {
        title: "Quality Assurance",
        icon: '/images/android-app-consulting.png',
        text: "Quality and accuracy are central to our development approach. We perform thorough validation and testing across dashboards, data models, calculations, and reports to help ensure that your Power BI environment delivers dependable information and consistent performance.",
      },
      {
        title: "Enterprise Power BI Apps",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "DevApp Grid builds enterprise-ready Power BI applications that help teams access important business information from a centralized environment. Our solutions can integrate with existing systems and workflows, making it easier for organizations to monitor performance and make informed decisions at scale.",
      },
      {
        title: "UI/UX Design",
        icon: '/images/app-iIntegration-icn.png',
        text: "We create clean and intuitive Power BI experiences that make complex information easier to understand. Our dashboard designs focus on usability, visual clarity, and efficient navigation so stakeholders can quickly locate important metrics and act on insights.",
      },
      {
        title: "Power BI Redesigning",
        icon: '/images/android-app-porting-icn.png',
        text: "If your existing Power BI dashboards no longer meet your business requirements, DevApp Grid can modernize their structure, appearance, and functionality. We improve outdated reports and workflows to create more effective analytics experiences that support current business and industry expectations.",
      },
      {
        title: "Power BI Support",
        icon: '/images/android-app-consulting.png',
        text: "Our support services help keep your Power BI environment stable, secure, and responsive after implementation. From troubleshooting and performance improvements to updates and ongoing technical assistance, DevApp Grid helps your team maintain a reliable analytics platform.",
      },
    ],
  },

  whyUs: {
    title: "Why Businesses Trust DevApp Grid for Power BI Development",
    text: "DevApp Grid combines Power BI expertise, structured development practices, and a client-focused approach to deliver business intelligence solutions that create lasting value. Our experience across different project requirements helps us establish strong standards for consulting, development, testing, and ongoing support.",
    cards: [
      {
        title: "Proven Track Record",
        icon:'/images/Proven.png',
        text: "Our experience in Power BI development enables us to approach projects with a strong understanding of business intelligence requirements. We focus on delivering dependable, scalable, and high-quality solutions that help organizations achieve practical results from their data.",
      },
      {
        title: "Customer-Centric Approach",
        icon:'/images/Customer.png',
        text: "We take time to understand the unique challenges, processes, and objectives of every client. Our solutions are planned around actual business needs, with continuous communication and attention to detail throughout the development lifecycle.",
      },
      {
        title: "Long-Term Partnerships",
        icon:'/images/Partnerships.png',
        text: "DevApp Grid focuses on building lasting client relationships through dependable service and consistent communication. We aim to understand not only your immediate requirements but also your future analytics goals, allowing us to remain a reliable technology partner as your business grows.",
      },
      {
        title: "Skilled and Experienced Team",
        icon:'/images/Team.png',
        text: "Our team includes experienced Power BI developers, data professionals, and technology specialists who understand both technical and business requirements. Their combined expertise helps us deliver solutions that balance functionality, usability, performance, and long-term scalability.",
      },
      {
        title: "Confidentiality and IP Protection",
        icon:'/images/Confidentiality.png',
        text: "DevApp Grid treats the protection of client data, business information, and intellectual property as a priority. We can work under appropriate confidentiality and intellectual property agreements to help safeguard sensitive information and maintain the trust placed in our team.",
      },
      {
        title: "Flexibility and Scalability",
        icon:'/images/Flexibility.png',
        text: "From interactive dashboards and executive reports to advanced analytics environments, DevApp Grid provides flexible Power BI services for different business requirements. Our solutions are built with scalability in mind, making it easier to adapt your analytics platform as your data, users, and operational needs expand.",
      },
      {
        title: "Agile Methodology",
        icon:'/images/Agile_Methodology.png',
        text: "We follow agile development practices to encourage collaboration, regular feedback, and continuous improvement throughout the project. An iterative approach allows our team to respond efficiently to changing requirements while keeping development focused on delivering meaningful business value.",
      },
      {
        title: "Commitment to Excellence",
        icon:'/images/Commitment.png',
        text: "At DevApp Grid, we maintain a strong focus on quality at every stage of the engagement. From understanding your requirements and planning the solution to development, testing, deployment, and support, our team works to deliver dependable Power BI services that meet high standards of performance and usability.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};
const microsoftdynamics365development: ServicePage = {
  hero: {
    h1: "Microsoft Dynamics 365 Development",
    h2: "Custom Dynamics 365 Solutions for Your Business",
    text: "Empower your business with DevApp Grid's Microsoft Dynamics NAV/D365 Business Central development services, a powerful business management solution created to support the evolving requirements of modern enterprises. Our expertise helps organizations streamline operations, improve collaboration, gain valuable business insights, and make confident decisions through flexible technology and intuitive solutions. At DevApp Grid, our experienced Microsoft Dynamics specialists focus on delivering reliable, scalable, and high-performing solutions tailored to your business objectives. From emerging businesses to large enterprises, we provide flexible development services that adapt to your workflows and support sustainable growth in a competitive digital environment.",
    points: [
      "40 hours per week",
      "Regular project updates",
      "Microsoft-certified expertise",
      "98%+ Client Retention",
      "Starting from $25 per hour",
    ],
    primaryBtn: { label: "Contact Us", href: "/contact-us" },
    secondaryBtn: { label: "See Our Work", href: "/portfolio" },
  },

  form: {
    title: "Request a Free Quote",
    subtitle: "Guaranteed Response within One Business Day!",
    badge: { src: "/images/contact-form-logo.png", alt: "Same Day Response Guaranteed" },
    placeholders: {
      name: "Name*",
      email: "Email*",
      phone: "Phone*",
      message: "Write a brief about your project...",
    },
    uploadLabel: "Upload file:",
    noFile: "No file chosen.",
    ndaLabel: "Please Send NDA",
    submit: "Schedule a free consultation",
    sending: "Sending...",
  },

  trusted: {
    title: "Innovation-Focused Microsoft Dynamics Implementation",
    text: "Modern businesses need technology that works with their existing operations rather than creating additional complexity. DevApp Grid delivers Microsoft Dynamics development services that help organizations automate workflows, strengthen customer relationships, and improve business agility. We tailor Dynamics solutions around your sales, marketing, customer service, logistics, and operational requirements. At DevApp Grid, our experienced Dynamics professionals build and customize Microsoft Dynamics 365 solutions to support your unique business objectives. From platform customization and integrations to complete CRM implementations, our team provides practical solutions designed to simplify processes, improve visibility, and create long-term business value.",
  },

stats: [
  { value: "10+", label: "Years of expertise", image: "/svg/icon-5.svg" },
  { value: "1500+", label: "Successful Projects", image: "/svg/icon-6.svg" },
  { value: "200+", label: "Satisfied Clients Worldwide", image: "/svg/icon-7.svg" },
  { value: "800K+", label: "Development Hours", image: "/svg/icon-8.svg" },
  { value: "100%", label: "Quality Focused Delivery", image: "/svg/icon-9.svg" },
],

  about: {
    title: "Enhance Your Office 365 Experience with Expert Development Support",
    paragraphs: [
      "Unlock greater value from Microsoft Office 365 and SharePoint Online with DevApp Grid's professional application development services. Our solutions are designed to improve productivity, simplify collaboration, and help teams work more efficiently by making better use of the Microsoft 365 ecosystem.",
      "We configure and customize Office 365 environments around your operational needs, including automated workflows, business integrations, and tailored collaboration experiences. Whether you are implementing Microsoft 365 for the first time or transitioning from legacy platforms, our team provides the technical guidance required for a smooth and effective transformation.",
      "Businesses across industries rely on Microsoft 365 to connect people, information, and processes. DevApp Grid helps you maximize that investment through practical solutions, thoughtful customization, and development expertise aligned with your long-term business goals.",
    ],
    image: "/images/Microsoft-dynemic-365.webp",
    imageAlt: "Microsoft Dynamics 365 development company USA",
  },

  whyChoose: {
    title: "Innovation-Driven Microsoft Dynamics Implementation",
    text: "DevApp Grid's Microsoft Dynamics implementation services are built to improve customer engagement and create more efficient business operations. By streamlining sales, marketing, and service workflows, our solutions help organizations respond faster, work smarter, and deliver stronger customer experiences. Our experienced team transforms business requirements into practical Dynamics solutions, from connecting third-party systems and configuring CRM workflows to developing customized functionality. Whether you are a growing company improving internal processes or an established enterprise modernizing customer engagement, we build solutions around your specific objectives. With DevApp Grid managing your Microsoft Dynamics 365 development requirements, you gain a dedicated technology partner focused on reliability, scalability, and measurable business outcomes. Our development approach combines technical expertise with a clear understanding of your operational needs.",
    image: "/images/Innovation-Led-Microsoft-Dynamics-Implementation.webp",
    imageAlt: "Innovation-led Microsoft Dynamics implementation",
  },

  process: {
    title: "Our Development Methodology",
    text: "At DevApp Grid, we follow a structured Microsoft Dynamics 365 development methodology that keeps technology aligned with your business priorities. From understanding your initial requirements through deployment and ongoing support, our team focuses on delivering reliable solutions that provide lasting value.",
    steps: [
      {
        title: "Business Requirements Analysis",
        icon: '/svg/proces-icon-1.svg',
        text: "We begin by understanding your business model, operational challenges, project goals, and expected outcomes. Our specialists evaluate your requirements in detail and collaborate with your team to establish a clear roadmap for the Dynamics 365 solution, ensuring that the planned development supports your long-term objectives.",
      },
      {
        title: "Engagement Planning",
        icon: '/svg/proces-icon-2.svg',
        text: "Once the project scope is established, DevApp Grid recommends an engagement approach that matches your requirements, timeline, and budget. Whether your project requires flexible time-and-material engagement or a clearly defined fixed-price model, we structure the collaboration to maintain transparency, accountability, and predictable progress.",
      },
      {
        title: "Design and Development",
        icon: '/svg/proces-icon-3.svg',
        text: "Our designers and developers turn the approved roadmap into a functional Dynamics 365 solution. We focus on intuitive experiences, clean implementation, efficient integrations, and scalable architecture. Each component is developed around your business processes so the final solution is practical, reliable, and ready to support real-world operations.",
      },
      {
        title: "Application Launch and Deployment",
        icon: '/svg/proces-icon-4.svg',
        text: "After development and validation, we prepare your Dynamics 365 solution for a smooth production launch. Our team manages deployment activities carefully, coordinates the transition into your business environment, and ensures that the implemented features are ready for everyday use. Agile practices help us maintain efficient delivery from planning through launch.",
      },
      {
        title: "Quality Assurance and Testing",
        icon: '/svg/proces-icon-5.svg',
        text: "Quality is an essential part of our development process. Our QA team evaluates every Dynamics 365 implementation through functional, integration, performance, and usability testing. We identify potential issues early, verify business requirements, and refine the solution to provide dependable performance and a consistent user experience.",
      },
      {
        title: "Ongoing Support and Maintenance",
        icon: '/svg/proces-icon-6.svg',
        text: "Our relationship with your business continues after deployment. DevApp Grid provides ongoing maintenance, monitoring, troubleshooting, and optimization to keep your Dynamics 365 environment stable and effective. As your requirements evolve, we help enhance the solution so it continues to deliver value and support changing business needs.",
      },
    ],
  },

  services: {
    title: "End-to-End Microsoft Dynamics 365 Services by DevApp Grid",
    text: "DevApp Grid provides comprehensive Dynamics 365 services covering consultation, development, customization, implementation, modernization, integration, management, and maintenance. Whether your goal is to improve sales performance, strengthen marketing operations, enhance customer support, or optimize project workflows, our team develops solutions that align with your business priorities.",
    cards: [
      {
        title: "Dynamics 365 for Sales",
        icon: '/images/cs-iphone-dev-icn.png',
        text: "Strengthen your sales operations with Dynamics 365 for Sales. DevApp Grid develops tailored solutions for lead qualification, opportunity management, pipeline visibility, and sales automation, helping your team manage prospects more effectively and turn opportunities into measurable revenue.",
      },
      {
        title: "Dynamics 365 for Customer Service",
        icon: '/images/android-app-consulting.png',
        text: "Create more responsive customer support with Dynamics 365 for Customer Service. Our customized solutions help teams organize cases, automate service workflows, access customer information, and deliver personalized interactions that improve satisfaction and retention.",
      },
      {
        title: "Dynamics 365 for Field Service",
        icon: '/images/letdiscuss-icon.png.webp',
        text: "Improve field operations with Dynamics 365 for Field Service. DevApp Grid builds solutions that support scheduling, technician coordination, location-based workflows, communication, and service management, enabling your field teams to respond efficiently and provide dependable on-site experiences.",
      },
      {
        title: "Power Platform Services",
        icon: '/images/app-iIntegration-icn.png',
        text: "Make better use of Microsoft Power Platform with solutions built around Power BI, Power Automate, Power Virtual Agents, and Power Apps. DevApp Grid helps automate repetitive processes, connect business data, build custom applications, and create insights that support faster and smarter decisions.",
      },
      {
        title: "Dynamics 365 for Project Service",
        icon: '/images/android-app-porting-icn.png',
        text: "Take control of project delivery with Dynamics 365 for Project Service. Our solutions support project planning, resource management, scheduling, time tracking, and collaboration, helping teams improve visibility and deliver projects with greater efficiency.",
      },
      {
        title: "Dynamics 365 for Marketing Automation",
        icon: '/images/android-app-consulting.png',
        text: "Build more effective marketing campaigns with Dynamics 365 for Marketing Automation. DevApp Grid helps businesses create targeted campaigns, automate customer journeys, organize content, and connect marketing activities with customer data for more consistent and engaging experiences.",
      },
    ],
  },

  whyUs: {
    title: "Why Choose DevApp Grid for Microsoft Dynamics 365 Consulting",
    text: "DevApp Grid combines Microsoft Dynamics expertise, practical development experience, and a customer-focused approach to help organizations build solutions that are reliable, scalable, and aligned with their business goals.",
    cards: [
      {
        title: "Domain Expertise",
        icon:'/images/Agile_Methodology.png',
        text: "Our Dynamics 365 specialists understand the technical and operational challenges businesses face. DevApp Grid develops customized solutions that fit your workflows, address specific requirements, and create practical improvements across your organization.",
      },
      {
        title: "Microsoft Certified Expertise",
        icon:'/images/Skilled-Python-Programmers.png',
        text: "Our Microsoft-focused professionals bring the technical knowledge needed to plan, customize, implement, and support Dynamics 365 environments. DevApp Grid applies platform best practices to help you overcome implementation challenges and achieve dependable results.",
      },
      {
        title: "Skilled Development Resources",
        icon:'/images/Premium-Code-Quality.png',
        text: "DevApp Grid brings together experienced developers and technology professionals who can support Dynamics 365 projects across different business environments. Our team focuses on delivering maintainable, scalable solutions while keeping your project requirements and priorities at the center of development.",
      },
      {
        title: "Microsoft-Centered Development",
        icon:'/images/Adherence-to-Project-Timeline.png',
        text: "Our development approach follows established Microsoft technologies, development practices, and solution patterns. This helps us build Dynamics 365 implementations that are structured, maintainable, and prepared to integrate with the broader Microsoft ecosystem.",
      },
      {
        title: "24\u00d77 Technical Support",
        icon:'/images/Excellent-Communication-Skills.png',
        text: "DevApp Grid provides ongoing technical assistance to help keep your Dynamics 365 environment operating smoothly. From deployment guidance and troubleshooting to optimization and strategy, our support team remains available to address issues and help your business move forward.",
      },
      {
        title: "Commitment to Quality",
        icon:'/images/Faster-Turnaround-Time.png',
        text: "Quality is built into every stage of our development process. DevApp Grid emphasizes secure coding, careful testing, performance, scalability, and maintainability to deliver Dynamics 365 solutions that remain dependable as your business grows and your technology requirements evolve.",
      },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "At DevApp Grid, we don't believe in one-size-fits-all; every industry has its own challenges, and our solutions are built to match. Backed by deep, hands-on experience across sectors, we deliver high-quality web applications, mobile apps, and custom software built around what your industry actually needs.",
  },

  faq: {
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our app and software development services and learn how we can help turn your idea into a successful digital product.",
  },

  talk: {
    title: "Have Something in Mind? Let's Talk",
    text: "Explore DevApp Grid’s services and the development process we follow for mobile app and software projects, and see what our clients say about working with us. Then start a conversation and let’s turn your next great idea into reality together.",
  },
};

export const SERVICE_PAGES: Record<string, ServicePage> = {
  "ios-app-development": IOS_APP_DEVELOPMENT,
  "android-app-development": androidappdevelopment,
  "swift-app-development": swiftappdevelopment,
  "kotlin-app-development": kotlinappdevelopment,
  "ipad-app-development": ipadappdevelopment,
  "pwa-development": pwadevelopment,
  "react-native-development": reactnativedevelopment,
  "flutter-app-development": flutterappdevelopment,
  "cross-platform-app-development": crossplatformappdevelopment,
  "mvp-app-development": mvpappdevelopment,
  "smart-watch-app-development": smartwatchappdevelopment,
  "hybrid-app-development": hybridappdevelopment,
  "web-design": webdesign,
  "uiux-development": uiuxdevelopment,
  "php-development": phpdevelopment,
  "joomla-development": joomladevelopment,
  "wordpress-development": wordpressdevelopment,
  "magento-development": magentodevelopment,
  "drupal-development": drupalsdevelopment,
  "aspnet-development": aspnetdevelopment,
  "angular-js-development": angularjsdevelopment,
  "mvp-software-development": mvpsoftwaredevelopment,
  "node-js-development": nodejsdevelopment,
  "python-development-company": pythondevelopment,
  "crm-software-development": crmsoftwaredevelopment,
  "ruby-on-rails-development": rubyonrailsdevelopment,
  "erp-software-development": erpsoftwaredevelopment,
  "devops-development": devopsdevelopment,
  "chat-bot": chatbot,
  "iot": iot,
  "laravel-development": laraveldevelopment,
  "hire-android-app-developers": hireandroidappdevelopers,
  "hire-dot-net-developers": hiredotnetdevelopers,
  "hire-flutter-app-developers": hireflutterappdevelopers,
  "hire-iphone-app-developers": hireiphoneappdevelopers,
  "hire-mobile-app-developers": hiremobileappdevelopers,
  "hire-laravel-developers": hirelaraveldevelopers,
  "hire-software-developers": hiresoftwaredevelopers,
  "hire-react-js-developer": hirereactjsdeveloper,
  "hire-react-native-developers": hirereactnativedevelopers,
  "hire-full-stack-developers": hirefullstackdevelopers,
  "hire-ai-developers": hireaidevelopers,
  "it-staff-augmentation": itstaffaugmentation,
  "it-staffing-agency": itstaffingagency,
  "applications-promotions": applicationspromotions,
  "search-engine-optimization": searchengineoptimization,
  "social-media": socialmedia,
  "pay-per-click": payperclick,
  "product-market-search": productmarketsearch,
  "aiml-development": aimldevelopment,
  "generative-ai-development": generativeaidevelopment,
  "ai-chatbot-development": aichatbotdevelopment,
  "llm-integration": llmintegration,
  "computer-vision-development": computervisiondevelopment,
  "salesforce-development-company": salesforcedevelopmentcompany,
  "microsoft-power-bi-consultancy-company": microsoftpowerbiconsultancycompany,
  "microsoft-dynamics-365-development": microsoftdynamics365development,
};

/** Slug se page ka data do. Na mile to null. */
export const getServicePage = (slug?: string | null): ServicePage | null =>
  SERVICE_PAGES[String(slug || "").trim().toLowerCase()] ?? null;