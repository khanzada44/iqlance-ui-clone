import { NavLink, ServicesData } from "@/types/navigation";

export const navLinks: NavLink[] = [
  {
    label: "About Us",
    href: "/about",
    dropdown: [
      { label: "About Us", href: "/about", icon: "/icons/about.svg" },
      { label: "Engagement Model", href: "/engagement-model", icon: "/icons/engagement.svg" },
      { label: "FAQ", href: "/faqs", icon: "/icons/faq.svg" },
      { label: "Why DevApp", href: "/why-DevApp", icon: "/icons/officeBuilding.svg" },
      { label: "Testimonials", href: "/testimonials", icon: "/icons/testimonials.svg" },
      { label: "Contact", href: "/contact-us", icon: "/icons/contact.svg" },
      { label: "Our Process", href: "/our-process", icon: "/icons/ourProcess.svg" },
      { label: "Careers", href: "/careers", icon: "/icons/careers.svg" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    dropdown: [], // filled by servicesData below
  },
  {
    label: "Industry",
    href: "/industry/healthcare",
    dropdown: [
      { label: "Healthcare", href: "/industry/healthcare", icon: "/icons/healthcare.svg" },
      { label: "Logistics", href: "/industry/logistics", icon: "/icons/logistics.svg" },
      { label: "Wellness & Fitness", href: "/industry/wellness-fitness", icon: "/icons/wellness-iq.png.webp" },
      { label: "Real Estate", href: "/industry/real-estate", icon: "/icons/realestate.svg" },
      { label: "Food & Restaurant", href: "/industry/food-restaurant", icon: "/icons/foodRestaurant.svg" },
      { label: "E-commerce", href: "/industry/e-commerce", icon: "/icons/e-commerce.svg" },
      { label: "Education", href: "/industry/education", icon: "/icons/education.svg" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions/on-demand",
    dropdown: [
      { label: "On Demand", href: "/solutions/on-demand", icon: "/icons/ondemand.svg" },
      { label: "Taxi Booking", href: "/solutions/taxi-booking", icon: "/icons/taxiBooking.svg" },
      { label: "Restaurant", href: "/solutions/restaurant", icon: "/icons/restaurant.svg" },
      { label: "Fitness", href: "/solutions/fitness", icon: "/icons/fitness.svg" },
      { label: "Social Networking", href: "/solutions/social-networking", icon: "/icons/socialNetworking.svg" },
      { label: "Dating App", href: "/solutions/dating-app", icon: "/icons/datingapp.svg" },
      { label: "Food Delivery App", href: "/solutions/online-food-ordering", icon: "/icons/fooddeliveryapp.svg" },
    ],
  },
  { label: "Our Work", href: "/portfolio" },
  { label: "Blogs", href: "/blog" },
];

// Icon badalne ke liye sirf us line ka icon: "..." badlein
const serviceCategories = [
  {
    id: "1",
    name: "Mobile App Development",
    href: "/services-category/mobile-app-development",
    icon: "/icons/default.svg",
    items: [
      { label: "iOS App Development", href: "/services-details/ios-app-development", icon: "/icons/icons/iso-icon.webp" },
      { label: "Android App Development", href: "/services-details/android-app-development", icon: "/icons/icons/and-icon.webp" },
      { label: "Swift App Development", href: "/services-details/swift-app-development", icon: "/icons/icons/swift-icon.webp" },
      { label: "Kotlin App Development", href: "/services-details/kotlin-app-development", icon: "/icons/icons/kotlin-icon.webp" },
      { label: "iPad App Development", href: "/services-details/ipad-app-development", icon: "/icons/icons/ipad-app-icon.webp" },
      { label: "PWA Development", href: "/services-details/pwa-development", icon: "/icons/icons/pwa-icon.png" },
      { label: "React Native Development", href: "/services-details/react-native-development", icon: "/icons/icons/react-native-icon.png" },
      { label: "Flutter App Development", href: "/services-details/flutter-app-development", icon: "/icons/icons/swift-icon.webp" },
      { label: "Cross Platform App Development", href: "/services-details/cross-platform-app-development", icon: "/icons/icons/cross-platform.png" },
      { label: "MVP App Development", href: "/services-details/mvp-app-development", icon: "/icons/icons/mvp-app-icon.svg" },
      { label: "Smart Watch App Development", href: "/services-details/smart-watch-app-development", icon: "/icons/icons/smart-watch-app-icon.webp" },
      { label: "Hybrid App Development", href: "/services-details/hybrid-app-development", icon: "/icons/icons/hybrid-app-icon.webp" },
    ],
  },
  {
    id: "2",
    name: "Web Development",
    href: "/services-category/web-development",
    icon: "/icons/default.svg",
    items: [
      { label: "Web Design", href: "/services-details/web-design", icon: "/icons/icons/web-design-icon.webp" },
      { label: "UI/UX Development", href: "/services-details/uiux-development", icon: "/icons/icons/ui-ux-icon.webp" },
      { label: "PHP Development", href: "/services-details/php-development", icon: "/icons/icons/php-development-icon.webp" },
      { label: "Joomla Development", href: "/services-details/joomla-development", icon: "/icons/icons/joomla-development-icon.webp" },
      { label: "WordPress Development", href: "/services-details/wordpress-development", icon: "/icons/icons/wordpress-development-icon.webp" },
      { label: "Magento Development", href: "/services-details/magento-development", icon: "/icons/icons/magento-development-icon.webp" },
      { label: "Drupal Development", href: "/services-details/drupal-development", icon: "/icons/icons/drupal-development-icon.webp" },
      { label: "ASP.NET Development", href: "/services-details/aspnet-development", icon: "/icons/icons/asp-net-development-icon.png" },
      { label: "AngularJS Development", href: "/services-details/angular-js-development", icon: "/icons/icons/angular-js-development-icon.webp" },
    ],
  },
  {
    id: "3",
    name: "Software Development",
    href: "/services-category/software-development",
    icon: "/icons/default.svg",
    items: [
      { label: "MVP Software Development", href: "/services-details/mvp-software-development", icon: "/icons/icons/mvp-app-icon.svg" },
      { label: "Node.js Development", href: "/services-details/node-js-development", icon: "/icons/icons/node-js-development-icon.webp" },
      { label: "Python Development", href: "/services-details/python-development-company", icon: "/icons/icons/python-development-company-icons.webp" },
      { label: "CRM Software Development", href: "/services-details/crm-software-development", icon: "/icons/icons/crm-software-development-icon.svg" },
      { label: "Ruby on Rails Development", href: "/services-details/ruby-on-rails-development", icon: "/icons/icons/ruby-on-rails-development-icon.webp" },
      { label: "ERP Software Development", href: "/services-details/erp-software-development", icon: "/icons/icons/erp-software-development-icon.svg" },
      { label: "DevOps Development", href: "/services-details/devops-development", icon: "/icons/icons/devops-development-icon.webp" },
      { label: "Chat Bot", href: "/services-details/chat-bot", icon: "/icons/icons/chat-bot-icon.webp" },
      { label: "IoT", href: "/services-details/iot", icon: "/icons/icons/iot-icon.webp" },
      { label: "Laravel Development", href: "/services-details/laravel-development", icon: "/icons/icons/laravel-development-icon.webp" },
    ],
  },
  {
    id: "4",
    name: "Hire Developers",
    href: "/services-category/hire-developers",
    icon: "/icons/default.svg",
    items: [
      { label: "Hire Android App Developers", href: "/services-details/hire-android-app-developers", icon: "/icons/icons/hire-android-app-developers-icon.webp" },
      { label: "Hire .NET Developers", href: "/services-details/hire-dot-net-developers", icon: "/icons/icons/hire-dot-net-developers-icon.png" },
      { label: "Hire Flutter App Developers", href: "/services-details/hire-flutter-app-developers", icon: "/icons/icons/hire-flutter-app-developers-icon.webp" },
      { label: "Hire iPhone App Developers", href: "/services-details/hire-iphone-app-developers", icon: "/icons/icons/hire-iphone-app-Developers-icon.webp" },
      { label: "Hire Mobile App Developers", href: "/services-details/hire-mobile-app-developers", icon: "/icons/icons/hire-mobile-app-developers-icon.webp" },
      { label: "Hire Laravel Developers", href: "/services-details/hire-laravel-developers", icon: "/icons/icons/hire-laravel-developers-icon.webp" },
      { label: "Hire Software Developers", href: "/services-details/hire-software-developers", icon: "/icons/icons/hire-software-developers-icon.webp" },
      { label: "Hire React JS Developer", href: "/services-details/hire-react-js-developer", icon: "/icons/icons/hire-react-native-developers-icon.png" },
      { label: "Hire React Native Developers", href: "/services-details/hire-react-native-developers", icon: "/icons/icons/hire-react-native-developers-icon.png" },
      { label: "Hire Full Stack Developers", href: "/services-details/hire-full-stack-developers", icon: "/icons/icons/hire-full-stack-developers-icon.webp" },
      { label: "Hire AI Developers", href: "/services-details/hire-ai-developers", icon: "/icons/icons/hire-ai-developers-icon.svg" },
      { label: "IT Staff Augmentation", href: "/services-details/it-staff-augmentation", icon: "/icons/icons/it-staff-augmentation-icon.svg" },
      { label: "IT Staffing Agency", href: "/services-details/it-staffing-agency", icon: "/icons/icons/it-staffing-agency.svg" },
    ],
  },
  {
    id: "5",
    name: "Digital Marketing",
    href: "/services-category/digital-marketing",
    icon: "/icons/default.svg",
    items: [
      { label: "Applications Promotions", href: "/services-details/applications-promotions", icon: "/icons/icons/applications-promotions-icon.webp" },
      { label: "Search Engine Optimization", href: "/services-details/search-engine-optimization", icon: "/icons/icons/search-engine-optimization-icon.webp" },
      { label: "Social Media", href: "/services-details/social-media", icon: "/icons/icons/social-media-icon.webp" },
      { label: "Pay Per Click", href: "/services-details/pay-per-click", icon: "/icons/icons/pay-per-click-icon.webp" },
      { label: "Product Market Search", href: "/services-details/product-market-search", icon: "/icons/icons/product-market-search-icon.webp" },
    ],
  },
  {
    id: "6",
    name: "AI & Machine Learning",
    href: "/services-category/ai-development",
    icon: "/icons/default.svg",
    items: [
      { label: "AI/ML Development", href: "/services-details/aiml-development", icon: "/icons/icons/ai-ml-development-icon.svg" },
      { label: "Generative AI Development", href: "/services-details/generative-ai-development", icon: "/icons/icons/generative-ai-development-icon.svg" },
      { label: "AI Chatbot Development", href: "/services-details/ai-chatbot-development", icon: "/icons/icons/ai-chat-bot-development-icon.svg" },
      { label: "LLM Integration", href: "/services-details/llm-integration", icon: "/icons/icons/llm-Integration-icon.svg" },
      { label: "Computer Vision Development", href: "/services-details/computer-vision-development", icon: "/icons/icons/computer-vision-development-icon.svg" },
    ],
  },
  {
    id: "7",
    name: "Enterprise Solutions",
    href: "/services-category/enterprise-solutions",
    icon: "/icons/default.svg",
    items: [
      { label: "Salesforce Development", href: "/services-details/salesforce-development-company", icon: "/icons/icons/salesforce-development-company-icon.webp" },
      { label: "Microsoft Power BI Consultancy", href: "/services-details/microsoft-power-bi-consultancy-company", icon: "/icons/icons/microsoft-power-bi-consultancy-company-icon.webp" },
      { label: "Microsoft Dynamics 365 Development", href: "/services-details/microsoft-dynamics-365-development", icon: "/icons/icons/microsoft-dynamics-365-development-iocn.webp" },
    ],
  },
];

// Mega menu ko name aur icon_url chahiye, ye yahan khud ban jate hain
export const servicesData: ServicesData = {
  title: "What we can do for you",
  categories: serviceCategories.map((category) => ({
    ...category,
    icon_url: category.icon,
    items: category.items.map((item) => ({
      name: item.label,
      href: item.href,
      icon: item.icon,
      icon_url: item.icon,
    })),
  })),
};

// Same names as before so existing components keep working. No API calls.
export const fetchDynamicNavLinks = async (): Promise<NavLink[]> => navLinks;
export const getServicesData = async (): Promise<ServicesData> => servicesData;