"use client";

import {
  useState,
  useRef,
  useEffect,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "../../contactForm/ContactForm";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Paperclip,
  Star,
} from "lucide-react";
import {
  ServiceSectionData,
  featuresTabsData,
  portfolioSlides,
  slides,
  testimonials,
  services,
} from "../logistics/data";
import {
  partners,
  technologies,
  stats,
  industries,
  faqsData,
} from "../../../../utils/data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { submitContactForm } from "@/services/send-call-request";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { getBlogs } from "@/services/blog";
import { useRouter } from "next/navigation";
// Phone: sirf digits, +, space, -, ( ) — "+" sirf shuru mein
const sanitizePhone = (value: string) =>
  value.replace(/[^\d+\s()-]/g, "").replace(/(?!^)\+/g, "").slice(0, 20);

// 10–15 digits zaroori
const getPhoneError = (phone: string) => {
  const value = (phone || "").trim();
  if (!value) return "Phone number is required";
  const cleaned = value.replace(/[\s()-]/g, "");
  if (!/^\+?\d+$/.test(cleaned)) return "Phone number can only contain digits";
  const digits = cleaned.replace(/\D/g, "");
  if (digits.length < 10) return "Phone number must be at least 10 digits";
  if (digits.length > 15) return "Phone number cannot be more than 15 digits";
  if (/^(\d)\1+$/.test(digits)) return "Enter a valid phone number";
  return "";
};

// FAQPage schema — wahi sawal jo page par dikh rahe hain (points bhi jawab mein)
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqsData.map((f: any) => ({
    "@type": "Question",
    name: String(f.question),
    acceptedAnswer: {
      "@type": "Answer",
      text: [String(f.answer || ""), ...(f.points || [])].join(" ").replace(/<[^>]*>/g, "").trim(),
    },
  })),
};

// Contact box: email + dono phone numbers clickable
function ContactLinks() {
  return (
    <>
      <div className="flex items-center justify-center gap-2 text-center lg:text-left break-all">
        <div
          className="w-6 h-6 bg-red-600"
          style={{
            maskImage: "url(/icons/email-icon.svg)",
            maskRepeat: "no-repeat",
            maskSize: "contain",
            WebkitMaskImage: "url(/icons/email-icon.svg)",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
          }}
        ></div>
        <a href="mailto:info@devappgrid.com" className="font-medium text-sm sm:text-base hover:text-red-600">
          info@devappgrid.com
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 text-center lg:text-left">
        <div
          className="w-6 h-6 bg-red-600"
          style={{
            maskImage: "url(/icons/phone-icon.svg)",
            maskRepeat: "no-repeat",
            maskSize: "contain",
            WebkitMaskImage: "url(/icons/phone-icon.svg)",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
          }}
        ></div>
        <span className="font-medium text-sm sm:text-base leading-6">USA:</span>
        <a href="tel:+18669788570" className="font-medium text-sm sm:text-base leading-6 hover:text-red-600">
          +1 (866) 978-8570
        </a>
        <span>,</span>
        <a href="tel:+13237477192" className="font-medium text-sm sm:text-base leading-6 hover:text-red-600">
          +1 (323) 747-7192
        </a>
      </div>
    </>
  );
}

export default function Logistic() {
  const [activeTab, setActiveTab] = useState<string>("driver");
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });
  const [activetechnologies, setActivetechnologies] = useState(0);
  const [open, setOpen] = useState<number>(-1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();
  const currentTab =
    featuresTabsData.find((tab) => tab.id === activeTab) || featuresTabsData[0];

  // Form State
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    phone: string;
    message: string;
    service: string;
    service_category: string;
    file: File | null;
    sendNda: boolean;
  }>({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: "",
    service_category: "",
    file: null,
    sendNda: false,
  });

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, file: e.target.files![0] }));
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target;
    const value = name === "phone" ? sanitizePhone(e.target.value) : e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Jaise hi user type karna shuru kare, us field ka error hata dein
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name || !formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email || !formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    const phoneError = getPhoneError(formData.phone);
    if (phoneError) {
      newErrors.phone = phoneError;
    }

    return newErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);
    setStatusMessage({
      type: "",
      text: "",
    });

    try {
      const payload = new FormData();

      payload.append("name", formData.name.trim());
      payload.append("email", formData.email.trim());
      payload.append("phone", formData.phone.replace(/[\s()-]/g, ""));
      payload.append("message", formData.message.trim());
      payload.append("is_nda", formData.sendNda ? "1" : "0");
      payload.append("service", formData.service || "");
      payload.append("service_category", formData.service_category || "");

      if (formData.file instanceof File) {
        payload.append("file", formData.file);
      }

      await submitContactForm(payload);
      router.push("/thanks-You");
      setStatusMessage({
        type: "success",
        text: "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        service: "",
        service_category: "",
        file: null,
        sendNda: false,
      });

      setErrors({});

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error: any) {
      console.error("Form submit failed:", error?.response?.data || error);

      let errorMessage = "Failed to send message. Please try again later.";

      if (error?.response?.data?.errors?.file) {
        errorMessage = error.response.data.errors.file.join(" ");
      } else if (error?.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error?.message) {
        errorMessage = error.message;
      }

      setStatusMessage({
        type: "error",
        text: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (statusMessage.text) {
      const timer = setTimeout(() => {
        setStatusMessage({ type: "", text: "" });
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [statusMessage.text]);

  // Section 2: Custom logistics app types
  const bottomFeatures = [
    {
      title: "Fleet Management Applications:",
      description:
        "Keep vehicle information, driver assignments, maintenance records, and fleet activity accessible through a central platform. Fleet managers can review vehicle availability, monitor assigned trips, and maintain records needed for day-to-day operations.",
    },
    {
      title: "On-Demand Delivery and Courier Apps:",
      description:
        "Develop applications that connect customers, dispatch teams, and delivery personnel. Features can include service requests, delivery assignments, estimated arrival information, order status updates, and delivery confirmation.",
    },
    {
      title: "Warehouse and Inventory Management Apps:",
      description:
        "Track incoming stock, outgoing orders, product movement, and inventory levels. Depending on operational requirements, the application can support barcode scanning, RFID integration, stock updates, and warehouse task management.",
    },
    {
      title: "Freight and Cargo Management Systems:",
      description:
        "Manage shipment details, freight orders, cargo records, documentation, and transportation schedules. These applications can help logistics teams coordinate shipments and maintain access to important information throughout the process.",
    },
  ];

  // Slider: naya text, images wahi purani (data.ts ke slides se)
  const logisticsSlides = [
    {
      title: "Advanced Driving Features Designed for Modern Fleet Management",
      description:
        "Don’t be confused about the next stop, routes, and delivery information. We get it. With our app, drivers can easily track down information, add trip details, and access everything they need in one place. Here’s what you get:",
      points: [
        "Automated delivery status updates",
        "Driver activity alerts and notifications",
        "Live route monitoring and trip monitoring",
        "Integrated GPS navigation",
        "Shipment and delivery tracking",
      ],
    },
    {
      title: "Take Your Logistics App Across Different Countries",
      description:
        "With our service, you can incorporate localization options into a single unified platform, from region-specific language settings to a fully translated interface. These include:",
      points: [
        "Expand your business into new regions",
        "Support for international and local languages",
        "User-selected language settings",
        "Customized local app menus, navigation, and labels",
        "Translated API integration",
      ],
    },
    {
      title: "Keep in Contact With Real-Time Driver Communication",
      description:
        "For a better logistics experience, good communication tools are essential. When a delivery issue requires attention, people should have an easy and clear way to reach the right contact. DevApp Grid’s expert logistics developers can incorporate the following options according to your requirements:",
      points: [
        "Configurable support availability and contact options",
        "Video calling and in-app voice options",
        "Image and document attachment support",
        "Customer enquiry and support chat",
      ],
    },
    {
      title: "Automated Trip Logging for Complete Visibility",
      description:
        "Your business has to manage more than deliveries at a time. Route planning, shipment records and tracking, and dispatch decisions all influence how efficiently your business runs. We develop logistics applications with practical tools that help your business:",
      points: [
        "Support business expansion",
        "Plan routes more efficiently",
        "Keep shipment records accessible",
        "Integrate and connect your existing systems",
      ],
    },
  ].map((item, i) => ({ ...item, id: i + 1, image: slides[i]?.image ?? "" }));

  // Image + text sections: naya text, images wahi purani (ServiceSectionData se)
  const serviceSections = [
    {
      title: "Improve Your Business Performance with DevApp Grid",
      description:
        "DevApp Grid helps businesses digitize their operations with smart logistics app development and scalable solutions designed for modern transportation and an intelligent supply chain ecosystem.",
      features: [
        "Post-launch support",
        "Cross-platform development",
        "Flexible development",
        "Cloud-based infrastructure",
        "Courier and dispatch software",
        "Supply chain management solutions",
      ],
    },
    {
      title: "Smart Logistics App Development Solutions to Optimize Your Operations",
      description:
        "DevApp Grid’s logistics app development solutions are customized to take the hassle out of the daily management and operational challenges that businesses face. Our services are cost-effective, boost your work efficiency, and integrate smoothly with your existing systems.",
      features: [
        "Fast integration with TMS and RFID platforms",
        "Enhanced customer satisfaction",
        "AI automation integration",
        "Ongoing support and maintenance",
        "Live tracking system",
      ],
    },
  ].map((item, i) => ({
    ...item,
    imageUrl: ServiceSectionData[i]?.imageUrl ?? "",
    imageAlt: item.title,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <div className="w-full max-w-7xl mx-auto">
        <section className="w-full max-w-7xl mx-auto px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-snug bg-linear-to-r from-red-500 via-red-800 to-red-900 bg-clip-text text-transparent">
                Logistics App
                <br className="hidden sm:block" />
                Development Company
              </h1>

              <p className="text-base md:text-lg leading-relaxed text-black">
                DevApp Grid is a top-ranking logistics app development company in
                Los Angeles that creates custom applications for fleet operations,
                freight operators, distributors, and transportation providers, because
                managing deliveries, shipments, warehouse activities, and vehicles
                across different areas and countries needs more than spreadsheet
                documentation and data gathering.
              </p>

              <p className="text-base md:text-lg leading-relaxed text-black">
                We have skilled logistics app developers who build intuitive delivery
                tracking apps that ease your daily operations. With our app, you can plan
                your daily logistics operations and get a clear view of what is
                happening at each stage of the delivery process.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-6">
                <Link
                  href="/contact-us"
                  className="group inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold px-6 py-3 transition duration-200 shadow-md cursor-pointer"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2 bg-white text-black border border-gray-300 hover:border-red-100 font-semibold px-6 py-3 transition duration-200 shadow-sm cursor-pointer"
                >
                  See Our Work
                  <ArrowRight className="w-4 h-4 text-black transition-transform duration-300 ease-in-out group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-5 relative pt-6 pr-4">
              <div className="relative bg-[#F7F8FA] border border-blue-100/60 rounded-2xl p-6 md:p-8 w-full shadow-lg">
                {/* Top Right Ribbon Badge */}
                <div className="absolute -top-6 -right-3 z-10 w-24 md:w-28 drop-shadow-md">
                  <img
                    src="/images/contact-form-logo.png"
                    alt="Same Day Response Guaranteed"
                    className="w-full h-auto object-contain"
                  />
                </div>

                {/* Form Heading */}
                <h2 className="text-xl md:text-2xl font-extrabold text-black mb-1">
                  Book a Free Consultation
                </h2>
                <p className="text-xs md:text-sm text-black font-medium mb-8">
                  Guaranteed Response within One Business Day!
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 sm:space-y-6"
                  noValidate
                >
                  <div>
                    <label htmlFor="lg-name" className="sr-only">Name</label>
                    <input
                      id="lg-name"
                      autoComplete="name"
                      type="text"
                      name="name"
                      placeholder="Name*"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={loading}
                      className={`w-full bg-transparent border-b-2 ${errors.name ? "border-red-500" : "border-gray-300"
                        } focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 transition-colors disabled:opacity-50`}
                    />
                    {errors.name && (
                      <span className="text-xs text-red-600 mt-1 block">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-email" className="sr-only">Email</label>
                    <input
                      id="lg-email"
                      autoComplete="email"
                      type="email"
                      name="email"
                      placeholder="Email*"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={loading}
                      className={`w-full bg-transparent border-b-2 ${errors.email ? "border-red-500" : "border-gray-300"
                        } focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 transition-colors disabled:opacity-50`}
                    />
                    {errors.email && (
                      <span className="text-xs text-red-600 mt-1 block">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-phone" className="sr-only">Phone</label>
                    <input
                      id="lg-phone"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={20}
                      aria-invalid={!!errors.phone}
                      type="tel"
                      name="phone"
                      placeholder="Phone*"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={() => {
                        if (formData.phone) {
                          setErrors((prev) => ({ ...prev, phone: getPhoneError(formData.phone) }));
                        }
                      }}
                      disabled={loading}
                      className={`w-full bg-transparent border-b-2 ${errors.phone ? "border-red-500" : "border-gray-300"
                        } focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 transition-colors disabled:opacity-50`}
                    />
                    {errors.phone && (
                      <span className="text-xs text-red-600 mt-1 block">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lg-message" className="sr-only">Project details</label>
                    <textarea
                      id="lg-message"
                      name="message"
                      rows={3}
                      placeholder="Write a brief about your project..."
                      value={formData.message}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-full bg-transparent border-b-2 border-gray-300 focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 resize-y transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* File Upload & NDA Checkbox */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs md:text-sm text-black pt-1">
                    <label className="flex items-center gap-1.5 cursor-pointer font-medium hover:text-black shrink-0">
                      <Paperclip className="w-4 h-4 text-black" />
                      <span>Upload file:</span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileChange}
                        disabled={loading}
                        className="hidden"
                      />
                    </label>

                    <span className="text-black truncate max-w-full sm:max-w-45">
                      {formData.file ? formData.file.name : "No file chosen."}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="nda"
                      checked={formData.sendNda}
                      disabled={loading}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          sendNda: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 border-gray-400 text-red-600 focus:ring-red-600 cursor-pointer rounded-xs"
                    />
                    <label
                      htmlFor="nda"
                      className="text-xs md:text-sm font-semibold text-black cursor-pointer"
                    >
                      Please Send NDA
                    </label>
                  </div>

                  

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-red-700 hover:bg-red-600 disabled:bg-red-400 font-bold text-xs md:text-sm py-3 px-6 transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed rounded-sm text-white!"
                    >
                      {loading ? (
                        <span className="text-white font-bold">Sending...</span>
                      ) : (
                        <span className="text-white font-bold flex items-center gap-2">
                          Schedule a free consultation
                          <ArrowRight className="w-4 h-4 shrink-0 text-white" />
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section>
          {/* Top Heading */}
          <div className="text-center max-w-6xl mx-auto mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-6 leading-snug px-5">
              Logistics App Development Expertise Built Around Real-World Delivery Challenges
            </h2>

            <div className="space-y-4 text-sm md:text-base text-black leading-relaxed text-center px-5">
              <p>
                Since 2018, we have delivered more than 20 logistics apps. We know how
                difficult it is to manage different delivery schedules and regional
                requirements, meet customer expectations, and track every delivery. But
                not anymore. With our logistics applications, you can handle it all
                without the hassle.
              </p>

              <p>
                Our professional team supports businesses that need technology and
                advanced applications for local and international delivery networks,
                real-time shipment tracking, and AI-based route optimization systems.
              </p>
            </div>
          </div>

          {/* Middle Banner Image */}
          <div className="w-full my-12 overflow-hidden">
            <Image
              src="/images/industry/logistics/logistics-fullwidth.webp"
              alt="Transportation and logistics app development"
              width={1200}
              height={400}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Bottom Heading & 2-Column Grid */}
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 leading-snug px-5">
                Custom Logistics App Development for Different Business Operations
              </h2>

              <p className="text-sm md:text-base text-black max-w-4xl mx-auto leading-relaxed px-5">
                Not all logistics firms manage deliveries, vehicles, and orders in the
                same way. While a freight operator would concentrate on cargo movement,
                documentation, and shipment visibility, a courier business might have
                to allocate hundreds of deliveries every day. DevApp Grid offers custom
                logistics app development according to each company&apos;s needs and
                procedures. Our logistics applications can support:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 px-5 mb-5">
              {bottomFeatures.map((item, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <ChevronRight className="w-5 h-5 text-black shrink-0 mt-0.5" />
                  <p className="text-sm md:text-base text-black leading-relaxed">
                    <strong className="font-bold text-black">
                      {item.title}
                    </strong>{" "}
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div>
            {/* CTA Box */}
            <div className="md:mt-20 bg-red-50 rounded-xl px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <img
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                loading="lazy"
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight faq">
                Looking for a Logistics App Development Company for Your Business?
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7 faq">
                Collaborate with our skilled logistics developers in Los Angeles and
                take your daily operations to the next level.
              </p>

              {/* Contact Box */}
              <div className="flex justify-center">
                <div className="w-[80%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <ContactLinks />
                </div>
              </div>

              <Link
                href="/contact-us"
                className="group mt-8 w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold inline-flex justify-center items-center gap-3 transition cursor-pointer"
              >
                Request a Free Quote
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10">
          <div className="mx-auto max-w-7xl">
            <style>{`
              .portfolio-swiper .swiper-pagination-bullet {
                background-color: #cbd5e1 !important;
                opacity: 1 !important;
              }
              .portfolio-swiper .swiper-pagination-bullet-active {
                background-color: #dc2626 !important;
              }
            `}</style>

            <Swiper
              className="portfolio-swiper pb-12"
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              autoplay={{
                delay: 30000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
            >
              {logisticsSlides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 mb-10 px-5">
                    {/* Image */}
                    {slide.image && (
                      <div className="w-full lg:w-1/2">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          loading="lazy"
                          className="w-full h-64 sm:h-80 md:h-96 lg:h-155 object-cover"
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="w-full lg:w-1/2">
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 lg:mb-6">
                        {slide.title}
                      </h2>

                      <p className="text-black leading-7 lg:leading-8 mb-6 lg:mb-8">
                        {slide.description}
                      </p>

                      <div className="space-y-3 lg:space-y-4">
                        {slide.points.map((point, index) => (
                          <div
                            key={index}
                            className="flex gap-3 items-baseline"
                          >
                            <ChevronRight size={18} />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        <section className="w-full max-w-7xl mx-auto px-4 py-12 md:py-16 space-y-16 md:space-y-24">
          {serviceSections.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`flex flex-col lg:flex-row gap-8 lg:gap-12 ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
              >
                {/* Content Side */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black leading-tight">
                    {item.title}
                  </h2>

                  <p className="text-black text-sm md:text-base leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="space-y-4 pt-2">
                    {item.features.map((feature, fIndex) => (
                      <li
                        key={fIndex}
                        className="flex items-center gap-3 text-black font-semibold text-sm md:text-base"
                      >
                        <ChevronRight className="w-4 h-4 text-black shrink-0 stroke-[2.5]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Image Side */}
                {item.imageUrl && (
                  <div className="w-full lg:w-1/2 min-h-87.5 sm:min-h-112.5 relative overflow-hidden shadow-sm">
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt || item.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </section>

        <section>
          <div className="max-w-7xl mx-auto px-4">
            <div className="md:mt-10 bg-red-50 px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <img
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                loading="lazy"
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />
              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight faq">
                Need a Logistics App for Your Business?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7 faq">
                Talk to our logistics software experts and get a free consultation for
                your project requirements.
              </p>
              <div className="flex justify-center">
                <div className="w-[80%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <ContactLinks />
                </div>
              </div>

              <Link
                href="/contact-us"
                className="group mt-8 w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold inline-flex justify-center items-center gap-3 transition cursor-pointer"
              >
                Let’s Discuss Your Project
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
        <section>
          <div className="space-y-4 text-sm md:text-base text-black leading-relaxed text-center px-5 mt-10">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-6 leading-snug">
              Client Testimonials
            </h2>
            <p>
              Our top priority from the beginning has always been customer
              satisfaction, and it feels good when the clients feel the same. So
              here are the words of some of our clients who have enjoyed working
              with us:
            </p>
          </div>
        </section>
        <section className="w-full max-w-6xl mx-auto px-4 py-12">
          <style>{`
                .portfolio-swiper .swiper-pagination-bullet {
                  background-color: #cbd5e1;
                  opacity: 1;
                }
                .portfolio-swiper .swiper-pagination-bullet-active {
                  background-color: #dc2626 !important; /* Red color */
                }
              `}</style>
          {/* Outer Card Wrapper with Fixed Border & Accent */}
          <div className="relative bg-white border border-red-300 p-8 md:p-10  shadow-sm hover:border-red-600 transition-all duration-300">
            {/* Left Blue Accent Line (Static) */}
            <div className="absolute top-0 left-0 bottom-0  z-10" />

            {/* Swiper Slider Component */}
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              navigation={{
                nextEl: ".custom-next",
                prevEl: ".custom-prev",
              }}
              loop={true}
              className="w-full"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  <div>
                    {/* Top User Info & Rating Section */}
                    <div className="flex items-center gap-4 mb-6">
                      {/* Avatar Circle */}
                      <div className="w-16 h-16 rounded-full border border-gray-200 p-1 flex items-center justify-center bg-gray-50 shrink-0">
                        <img
                          src={item.image}
                          alt={`${item.name} – client review`}
                          loading="lazy"
                          className="w-full h-full object-contain rounded-full"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg";
                          }}
                        />
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-black mb-1">
                          {item.name}
                        </h4>
                        {/* Stars */}
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, index) => (
                            <Star
                              key={index}
                              className="w-5 h-5 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Review Text */}
                    <p className="text-black text-base md:text-lg leading-relaxed mb-8 max-w-4xl font-normal">
                      {item.review}
                    </p>

                    {/* Google Verified Branding */}
                    <div className="space-y-1 pb-2 md:pb-0">
                      <span className="text-xs text-black font-medium block">
                        verified
                      </span>
                      <img
                        src={item.verifiedImage}
                        alt="Verified Google review"
                        className="h-7 object-contain"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg";
                        }}
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* STATIC NAVIGATION BUTTONS (Outside Swiper, inside Outer Card) */}
            <div className="absolute bottom-8 right-8 md:bottom-10 md:right-10 flex items-center gap-2 z-20">
              <button
                className="custom-prev bg-red-700 hover:bg-red-600 text-white p-3 rounded-none transition-colors duration-200 focus:outline-none cursor-pointer"
                aria-label="Previous Slide"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                className="custom-next bg-red-700 hover:bg-red-600 text-white p-3 rounded-none transition-colors duration-200 focus:outline-none cursor-pointer"
                aria-label="Next Slide"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>
        <section>
          {/* Heading */}
          <div>
            <h2 className="flex justify-center font-bold text-3xl mb-4 mt-2">
              Frequently Asked Questions
            </h2>

            <p className="mt-8 mb-10 max-w-5xl mx-auto text-black text-base md:text-lg leading-6 text-center px-5">
              We answer questions about logistics app development every day.
              If you have questions too, you will find the most common ones
              answered below:
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {faqsData.map((faq, index) => {
              const isOpen = open === index;

              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    className="w-full flex justify-between items-center gap-4 px-5 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`shrink-0 transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180" : "rotate-0"
                        }`}
                    >
                      <ChevronDown size={22} />
                    </span>
                  </button>

                  {/* Smooth FAQ Content */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 text-[16px] leading-8 text-black">
                        {faq.answer}
                      </div>
                      {faq.points && (
                        <ul className="mt-5 space-y-4">
                          {faq.points.map((point, i) => (
                            <li
                              key={i}
                              className="flex gap-3 text-[17px] leading-8 text-black items-center m-0"
                            >
                              <ChevronRight
                                size={18}
                                className="mt-1 text-black shrink-0"
                              />

                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}