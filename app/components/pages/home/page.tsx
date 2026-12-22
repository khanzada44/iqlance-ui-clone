"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, Star, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import ContactForm from "../../contactForm/ContactForm";
import { faqs_home_data } from "../../../../utils/data";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  blogs,
  servicesData,
  processSteps,
  portfolioSlides,
  slides,
  services,
  testimonials,
} from "../home/services-data";
import { partners, stats, industries } from "../../../../utils/data";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
const containerVariants = {
  hidden: {
    rotate: 0,
  },

  visible: {
    rotate: 360,

    transition: {
      duration: 1.8,
      ease: [0.42, 0, 0.58, 1],
      staggerChildren: 0.12,
    },
  },
} as any;

const cardVariants = {
  hidden: {
    opacity: 0,
    scale: 0.3,
    rotate: -180,
  },

  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,

    transition: {
      type: "spring",
      stiffness: 90,
      damping: 15,
      mass: 0.8,
    },
  } as any,
};

const redCards = [1, 3, 5, 7];
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs_home_data.map((f) => ({
    "@type": "Question",
    name: String(f.question),
    acceptedAnswer: { "@type": "Answer", text: String(f.answer).replace(/<[^>]*>/g, "") },
  })),
};
// Homepage counters ke asli numbers (HTML mein yahi dikhenge)
const STATS = { retention: 96, saas: 19, industries: 30, projectStart: 24 };

export default function Home() {
  const [open, setOpen] = useState(-1);
  // Asli numbers pehle se — Google aur bina-JS visitors ko "96%" nazar aaye, "0%" nahi
  const [retention, setRetention] = useState(STATS.retention);
  const [saas, setSaas] = useState(STATS.saas);
  const [industriess, setIndustriess] = useState(STATS.industries);
  const [projectStart, setProjectStart] = useState(STATS.projectStart);

  const statsRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = statsRef.current;

    if (!element) return;

    // Agar counters abhi screen par nahi, to 0 se shuru karo (scroll par ginti chalegi)
    if (element.getBoundingClientRect().top > window.innerHeight) {
      setRetention(0);
      setSaas(0);
      setIndustriess(0);
      setProjectStart(0);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const duration = 1500;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);

            setRetention(Math.floor(progress * STATS.retention));
            setSaas(Math.floor(progress * STATS.saas));
            setIndustriess(Math.floor(progress * STATS.industries));
            setProjectStart(Math.floor(progress * STATS.projectStart));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);

          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const icons = [
    "/icons/linkedin-icn.svg",
    "/icons/twitter-icon.svg",
    "/icons/email-icon.svg",
    "/icons/hubspot.svg",
  ];
  const img_services = [
    { id: 1, src: "/images/Screenshot_1.jpg", alt: "Machine Learning" },
    { id: 2, src: "/images/Screenshot_2.jpg", alt: "Mobile Development" },
    { id: 3, src: "/images/Screenshot_3.jpg", alt: "Microsoft 365" },
    { id: 4, src: "/images/Screenshot_4.jpg", alt: "Microsoft .NET" },
    { id: 5, src: "/images/Screenshot_5.jpg", alt: "Flutter App Development" },
    { id: 6, src: "/images/Screenshot_6.jpg", alt: "Artificial Intelligence" },
    {
      id: 7,
      src: "/images/Screenshot_7.jpg",
      alt: "React Native App Development",
    },
    { id: 8, src: "/images/Screenshot_8.jpg", alt: "Python Development" },
    { id: 9, src: "/images/Screenshot_9.jpg", alt: "Web Development" },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <div className="">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 w-full">
          {/* LEFT CONTENT */}
          <section className="relative w-full min-h-155 overflow-hidden">
            {/* Background Video */}
            {/* <video
              className="absolute inset-0 w-full h-full object-cover"
              src="/videos/banner_dev-app-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            /> */}
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src="/videos/banner_dev-app-video.mp4"
              poster="/images/banner-poster.png"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-black/65" />
            <div className="relative z-10 mx-auto w-[92%] min-h-155 flex items-center">
              <div className="w-full lg:w-[58%] xl:w-[55%] py-16 lg:py-20">
                <p className="text-white/90 text-sm sm:text-base md:text-lg font-medium mb-3">
                  A premium Mobile App Development Company in Los Angeles that covers the full development cycle.
                </p>
                <h1 className="max-w-3xl text-3xl sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[58px] font-bold italic leading-[1.08] mb-5 text-white">
                  DevApp Grid - Mobile App Development Company
                </h1>
                <p className="max-w-1xl text-white/80 text-sm sm:text-base md:text-lg leading-relaxed">
                  DevApp Grid is one of the top mobile app development companies
                  in Los Angeles for those who need it done right. We have a team
                  experienced in cloud, full stack, mobile, custom software, and
                  tech engineering from kickoff through launch rollout.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-7">
                  <Link href="/contact-us">
                    <button className="group bg-red-700 hover:bg-red-600 text-white px-6 py-3.5 font-semibold flex items-center justify-center gap-3 transition">
                      Book Your Free Consultation
                      <ArrowRight
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </Link>

                  <Link href="/portfolio">
                    <button className="group border border-white/50 hover:border-white text-white px-7 py-3.5 font-semibold flex items-center justify-center gap-3 transition">
                      Our Work
                      <ArrowRight
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div
          ref={statsRef}
          className="max-w-7xl mx-auto w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 md:gap-6 px-2 sm:px-4 py-6 sm:py-8 mt-10 mb-10"
        >
          <div className="text-center flex flex-col items-center justify-center">
            <div className="flex items-end gap-1">
              <p className="text-xl sm:text-2xl md:text-4xl lg:text-4xl font-bold text-black">
                {retention}
              </p>

              <span>%</span>
            </div>

            <p className="text-xs sm:text-sm text-black font-medium">
              Client Retention
            </p>
          </div>

          {/* SAAS */}
          <div className="text-center flex flex-col items-center justify-center">
            <div className="flex items-end gap-1">
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black">
                {saas}
              </p>

              <span>+</span>
            </div>

            <p className="text-xs sm:text-sm text-black font-medium">
              SaaS Built
            </p>
          </div>

          <div className="flex items-center justify-center">
            <Image
              className="max-w-25 sm:max-w-32.5 lg:max-w-40 w-full h-auto object-contain"
              src="/images/North-Dallas-Chamber-Logo.webp"
              alt="North Dallas Chamber Logo"
              width={200}
              height={100}
            />
          </div>

          <div className="flex items-center justify-center">
            <Image
              className="w-14 sm:w-16 md:w-20 lg:w-24 h-auto object-contain"
              src="/images/iso-1080x675-1.webp"
              alt="ISO Certification"
              width={1080}
              height={675}
            />
          </div>

          {/* CLUTCH */}
          <div className="flex items-center justify-center">
            <Image
              className="max-w-22.5 sm:max-w-27.5 lg:max-w-35 w-full h-auto object-contain"
              src="/images/clutch-logo-update.png.webp"
              alt="Clutch Logo"
              width={200}
              height={100}
            />
          </div>

          {/* INDUSTRIES */}
          <div className="text-center flex flex-col items-center justify-center">
            <div className="flex items-end gap-1">
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black">
                {industriess}
              </p>

              <span>+</span>
            </div>

            <p className="text-xs sm:text-sm text-black font-medium">
              Industries
            </p>
          </div>

          {/* PROJECT START */}
          <div className="text-center flex flex-col items-center justify-center col-span-2 sm:col-span-1">
            <div className="flex items-end gap-1">
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black">
                {projectStart}
              </p>

              <span>Hrs</span>
            </div>

            <p className="text-xs sm:text-sm text-black font-medium">
              Project Start
            </p>
          </div>
        </div>

        <div className="mt-10 mb-10 w-full max-w-7xl mx-auto px-2">
          <Swiper
            className="portfolio-swiper"
            modules={[Pagination, Autoplay]}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 3000,
            }}
            loop={true}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div className="grid grid-cols-1 items-start gap-6 px-1 pb-16 lg:grid-cols-[55%_45%] lg:gap-8">
                  <div className="w-full">
                    <h2 className="mt-8 text-2xl font-bold leading-snug">
                      {slide.title}
                    </h2>

                    <p className="mt-3 text-xs leading-6 text-black sm:text-sm">
                      {slide.description1}
                    </p>

                    <p className="mb-6 mt-3 text-xs leading-6 text-black sm:mb-10 sm:text-sm sm:leading-8">
                      {slide.description2}
                    </p>

                    <div className="space-y-5">
                      {slide.services.map((service, i) => (
                        <div
                          key={i}
                          className="m-0 grid grid-cols-1 gap-2 md:grid-cols-[50%_50%]"
                        >
                          <span className="text-sm font-extrabold text-red-700">
                            {service.title}
                          </span>
                          <ul className="list-disc space-y-2 pl-5 text-sm">
                            {service.items.map((item, j) => (
                              <li key={j}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="w-full max-w-[85%] lg:ml-0">
                    <div className="flex flex-col items-center lg:items-start">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        className="w-full max-w-65 h-auto object-contain sm:max-w-75"
                        width={300}
                        height={200}
                      />

                      <div className="mt-6 w-full text-center sm:mt-8 lg:text-left">
                        <h3 className="text-lg font-bold leading-snug text-red-700 sm:text-xl">
                          {slide.consultation}
                        </h3>

                        <p className="mt-2 text-sm text-black sm:text-base">
                          (We sign NDA)
                        </p>

                        <Link
                          href="/lets-talk"
                          className="group mt-2 flex w-full items-center justify-center gap-3 bg-red-700 px-8 py-4 font-semibold text-white transition hover:bg-red-600 sm:w-fit"
                        >
                          Get a Free Project Consultation
                          <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <style>
            {`
          .portfolio-swiper .swiper-pagination-bullet {
            background-color: #cbd5e1 !important;
            opacity: 1 !important;
          }

          .portfolio-swiper .swiper-pagination-bullet-active {
            background-color: #dc2626 !important;
          }
        `}
          </style>
        </div>

        <div className="w-full px-3 sm:px-5 py-10 sm:py-12 max-w-7xl mx-auto ">
          <div className="w-full max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-center">

              {/* Left Column (50% on Large Screens) */}
              <div className="w-full flex justify-center">
                <Image
                  src="/images/home/travis_h.webp"
                  alt="Travis H, IT Project Specialist, USA"
                  width={500}
                  height={500}
                  className="object-cover w-full max-w-md lg:max-w-full h-125!"
                />
              </div>

              {/* Right Column (50% on Large Screens) */}
              <div className="w-full text-center lg:text-left">
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-red-600 leading-tight">
                  Talk to a US-Based Technology Specialist About Your Project
                </h2>

                <h3 className="mt-5 sm:mt-6 text-2xl sm:text-3xl font-bold">
                  Travis H
                </h3>

                <p className="text-black text-base sm:text-lg mt-1">
                  IT Project Specialist, USA
                </p>

                <p className="mt-5 sm:mt-6 text-black  leading-7 sm:leading-8 text-base sm:text-lg">
                  With more than 10 years of experience, DevApp Grid has helped
                  businesses build, modernize, and scale technology platforms across
                  AI, data, cloud, software engineering, and app development. Then
                  what are you waiting for? Book a free call and scale your business.
                </p>

                <div className="mt-6 sm:mt-8 flex justify-center lg:justify-start">
                  <a
                    href="tel:+18669788570"
                    className="border border-red-600 px-4 sm:px-6 py-3 text-base sm:text-xl font-semibold transition flex gap-1.5 items-center w-full sm:w-auto justify-center hover:bg-red-50"
                  >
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
                    />
                    USA +1 (866) 978-8570
                  </a>
                </div>

                <div className="mt-4 sm:mt-5 flex justify-center lg:justify-start">
                  <Link
                    href="/lets-talk"
                    className="group w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-semibold flex justify-center items-center gap-3 transition cursor-pointer"
                  >
                    Book Your Free Strategy Call
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                <div className="flex gap-6 sm:gap-8 mt-8 sm:mt-10 text-2xl sm:text-3xl text-[#184A8B] justify-center lg:justify-start">
                  <i className="ri-linkedin-fill" aria-hidden="true"></i>
                  <i className="ri-twitter-x-line" aria-hidden="true"></i>
                  <a href="mailto:info@devappgrid.com" aria-label="Email DevApp Grid">
                    <i className="ri-mail-fill" aria-hidden="true"></i>
                  </a>
                  <i className="ri-share-line" aria-hidden="true"></i>
                </div>
              </div>

            </div>
          </div>
          <div className="w-full mt-15 sm:mt-5 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              Our Full Range of Development Services
            </h2>

            <p className="mt-4 sm:mt-6 w-full text-sm sm:text-base md:text-lg text-black leading-5 sm:leading-9">
              DevApp Grid brings all the capabilities under one roof to save you
              from the hassle. As a leading custom software company in Los Angeles,
              covering backend systems, MVPs, AI development, and mobile apps across
              all the industries. We&apos;re one strong team, not a chain of
              subcontractors. Our further ranges are listed below:
            </p>
          </div>
        </div>

        <section className="w-full px-3 sm:px-5 py-10 sm:py-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="border border-gray-200 p-6 sm:p-8 hover:shadow-lg transition duration-300"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  width={80}
                  height={64}
                  className="w-20 h-12 sm:w-16 sm:h-16 object-contain mb-4 sm:mb-6"
                />

                <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 sm:mb-4">
                  {service.title}
                </h3>

                <p className="text-black leading-7 sm:leading-8 text-sm sm:text-base md:text-lg">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="w-full max-w-7xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay]}
            className="portfolio-swiper"
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            autoHeight={false}
          >
            {portfolioSlides.map((slide, index) => (
              <SwiperSlide key={index} className="h-auto!">
                <div className="flex h-full w-full bg-red-100 px-4 py-8 sm:px-6 sm:py-10 md:px-12 ">
                  <div className="grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10">
                    <div className="flex min-w-0 flex-col">

                      <h3 className="mb-4 text-xl font-bold sm:mb-6 sm:text-2xl md:text-4xl">
                        {slide.title}
                      </h3>

                      <p className="mb-8 text-base leading-7 text-black sm:mb-10 sm:text-lg sm:leading-8 md:text-xl">
                        {slide.description}
                      </p>

                      {/* FEATURES */}
                      <ul className="mb-6 space-y-3 text-sm sm:mb-8 sm:space-y-4 sm:text-base">
                        {slide.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <ChevronRight
                              size={14}
                              className="mt-1 h-4 w-4 shrink-0 md:h-5 md:w-5"
                            />

                            <span className="leading-6">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mb-6 flex flex-wrap gap-5 sm:mb-8 sm:gap-8">
                        {slide.technologies.map((tech, i) => (
                          <div
                            key={i}
                            className="flex flex-col items-center text-center"
                          >
                            <Image
                              src={tech.icon}
                              alt={tech.name}
                              width={36}
                              height={36}
                              className="h-8 w-8 object-contain sm:h-9 sm:w-9"
                            />

                            <p className="mt-2 text-xs sm:text-sm">
                              {tech.name}
                            </p>
                          </div>
                        ))}
                      </div>
                      <Link
                        href="/portfolio"
                        className="group flex w-full items-center justify-center gap-3 bg-red-700 px-8 py-4 font-semibold text-white transition hover:bg-red-600 sm:w-fit"
                      >
                        View Case Study
                        <ArrowRight
                          size={18}
                          className="transition-transform duration-300 group-hover:translate-x-2"
                        />
                      </Link>
                    </div>
                    <div className="flex w-full items-center justify-center">
                      <div className="flex w-full items-center justify-center">
                        <Image
                          src={slide.image}
                          alt={slide.title}
                          width={1200}
                          height={800}
                          sizes="100vw"
                          className="max-h-125 w-full object-contain lg:max-h-135"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <style>{`
    .portfolio-swiper .swiper-wrapper {
      align-items: stretch;
    }

    .portfolio-swiper .swiper-slide {
      height: auto !important;
      display: flex;
    }

    .portfolio-swiper .swiper-slide > div {
      width: 100%;
    }

    .portfolio-swiper .swiper-pagination-bullet {
      background-color: #cbd5e1 !important;
      opacity: 1 !important;
    }

    .portfolio-swiper .swiper-pagination-bullet-active {
      background-color: #dc2626 !important;
    }
  `}</style>
        </div>

        <div className="w-full bg-red-50 px-4 sm:px-6 md:px-12 py-8 sm:py-10 mt-10 mb-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 sm:gap-8 text-center lg:text-left">
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black leading-tight">
                See how our team captures your concept
                <br className="hidden sm:block" />
                Into an Innovative Product
              </h2>

              <p className="mt-4 sm:mt-5 text-black text-base sm:text-lg leading-6 max-w-xl mx-auto lg:mx-0">
                Our portfolio is self-explanatory. When choosing a trustworthy software and app development
                company, businesses in the USA rely on such expertise and proficiency.
              </p>
            </div>

            <div className="flex justify-center">
              <Link
                href="/contact-us"
                className="group mt-6 sm:mt-8 bg-red-700 text-white px-6 py-3 font-semibold flex items-center justify-center gap-3 hover:bg-red-600 transition w-full sm:w-auto"
              >
                Schedule a free consultation
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="w-full text-center pt-2 mt-10 mb-10">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black leading-tight px-2">
            How DevApp Grid Actually Works
          </h2>
        </div>

        <div className="mt-10 mb-15 w-full pt-2 max-w-7xl mx-auto">
          <div className="overflow-hidden bg-red-50">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-2">
              <div className="h-full min-h-75 lg:min-h-125">
                <Image
                  src="/images/home/AI_Development_Company-2.png"
                  alt="AI Development Company"
                  width={1200}
                  height={800}
                  sizes="100vw"
                  className="block h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center p-6 sm:p-8 lg:p-10">
                <div>
                  <p className="text-base leading-relaxed text-black sm:text-lg md:text-xl">
                    From scratch to the end, every engagement is staffed by senior full-stack, mobile, and cloud
                    engineers, the same people you scoped with. Quality-Driven Engineering tracks 98.9% on-time
                    delivery; scope, timeline, and budget remain in line because they are consistently checked.
                    Integrate engineers into your team, manage a specialized pod, or give us complete control;
                    it&apos;s your decision, made clear from the start, and not found in the middle of the project.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="max-w-7xl mx-auto w-full overflow-x-hidden bg-red-50 px-4 py-10 pt-2 sm:px-6 sm:py-12 md:px-12">
          <div className="mx-auto mt-10 mb-10 w-full max-w-4xl px-2 text-center sm:mt-14">
            <Image
              src="/images/letdiscuss-icon.png.webp"
              alt="Talk to the DevApp Grid team"
              width={64}
              height={64}
              className="mx-auto mb-4 h-12 w-12 object-contain sm:mb-6 sm:h-16 sm:w-16"
            />
            <h2 className="text-2xl font-bold text-black sm:text-3xl md:text-4xl faq">
              Dream It. Plan It. Let&apos;s Build It.
            </h2>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-4 max-w-3xl text-base text-black sm:mt-5 sm:text-lg faq">
              Not a random call, not a sales deck, check out our specific thing
              that keeps your project from going sideways. Our designers and
              developers aren&apos;t just experienced; they&apos;re certified,
              driven, and genuinely obsessed with getting the details right. So,
              don&apos;t let a good idea stay on paper.
            </p>
            <div className="flex justify-center">
              <div className="mt-6 flex w-full max-w-3xl flex-col items-center justify-center gap-3 border border-red-300 px-4 py-4 text-sm sm:mt-8 sm:px-6 sm:py-5 sm:text-base md:flex-row md:text-lg">
                <span className="flex items-center gap-1 font-semibold">
                  <div
                    className="h-6 w-6 shrink-0 bg-red-600"
                    style={{
                      maskImage: "url(/icons/email-icon.svg)",
                      maskRepeat: "no-repeat",
                      maskSize: "contain",
                      WebkitMaskImage: "url(/icons/email-icon.svg)",
                      WebkitMaskRepeat: "no-repeat",
                      WebkitMaskSize: "contain",
                    }}
                  />
                  <a href="mailto:info@devappgrid.com" className="hover:text-red-600">info@devappgrid.com</a>
                </span>

                <span className="block"></span>
                <span className="flex flex-wrap items-center justify-center gap-1">
                  <div
                    className="h-6 w-6 shrink-0 bg-red-600"
                    style={{
                      maskImage: "url(/icons/phone-icon.svg)",
                      maskRepeat: "no-repeat",
                      maskSize: "contain",
                      WebkitMaskImage: "url(/icons/phone-icon.svg)",
                      WebkitMaskRepeat: "no-repeat",
                      WebkitMaskSize: "contain",
                    }}
                  />
                  USA: <a href="tel:+18669788570" className="font-bold hover:text-red-600">+1 (866) 978-8570</a>,{" "}<a href="tel:+13237477192" className="font-bold hover:text-red-600">+1 (323) 747-7192</a>
                </span>
              </div>
            </div>
            <div className="flex justify-center">
              <Link
                href="/lets-talk"
                className="group mt-6 flex w-full items-center justify-center gap-3 bg-red-700 px-6 py-3 font-semibold text-white transition hover:bg-red-600 sm:mt-8 sm:w-auto"
              >
                Let's Discuss
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </Link>
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto text-center sm:mt-14 px-3 mb-10 mt-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
            Hire Our Mobile App Developers &amp; Software Development Teams.
          </h2>

          <p className="mt-4 sm:mt-6 text-black  text-sm sm:text-base md:text-lg leading-7 sm:leading-8">
            We choose the best technology for your particular requirements rather than the one we just
            happen to work with. One custom software development company, not a network of suppliers,
            should handle everything from the initial architecture choice to legacy upgrading. Let&apos;s
            know more about us:
          </p>
        </div>
        <section className="mb-10 max-w-7xl mx-auto px-4">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={3}
            spaceBetween={24}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 16 },
              640: { slidesPerView: 1.5, spaceBetween: 20 },
              768: { slidesPerView: 2.2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {servicesData.map((service) => (
              <SwiperSlide key={service.id} className="h-auto!">
                <div className="border border-transparent hover:border-red-600 hover:shadow-lg transition-all duration-300 rounded-none p-6 sm:p-8 h-full bg-white flex flex-col justify-between cursor-pointer">
                  <div>
                    <Image
                      src={service.icon}
                      alt={service.title}
                      width={40}
                      height={40}
                      className="w-10 h-10 object-contain mb-6"
                    />
                    <h3 className="text-lg sm:text-xl font-bold text-black mb-3 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-black  leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex">
                    <Link
                      href="/lets-talk"
                      className="group mt-6 sm:mt-8 bg-red-700 text-white px-6 py-3 font-semibold flex items-center justify-center gap-3 hover:bg-red-600 transition w-full sm:w-auto"
                    >
                      <span>{service.button || "Hire Now"}</span>
                      <ArrowRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-2"
                      />
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
        <div className="px-3 mt-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mt-10">
            Our Easy Development Process
          </h2>
          <p className="max-w-5xl mx-auto text-center text-black mt-5 sm:mt-6 leading-5 sm:leading-8 text-sm sm:text-base font-semibold">
            A development timeline cannot be sufficient for a project to be profitable. At any major step,
            the company must have smart decision-making capability and consistent interaction. This is how
            we develop your concept from a first call to a functional digital product.
          </p>
        </div>
        <section className="mt-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {processSteps.map((step) => (
                <div
                  key={step.id}
                  className="group relative border border-gray-100 rounded-3xl sm:rounded-[30px] bg-white pt-16 sm:pt-20 pb-6 sm:pb-8 px-5 sm:px-8 hover:shadow-xl transition-all duration-300 mb-10"
                >
                  <div className="absolute -top-8 sm:-top-10 right-5 sm:right-8 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24  border-2 border-gray-300  rounded-2xl flex items-center justify-center transition-all duration-300">
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={56}
                      height={56}
                      className="w-8 h-8 sm:w-10 sm:h-10 lg:w-14 lg:h-14 object-contain"
                    />
                  </div>

                  <div className="flex items-start gap-3 sm:gap-5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-50 group-hover:bg-red-600 rounded-tr-2xl rounded-br-2xl flex items-center justify-center shrink-0 transition-all duration-300">
                      <span className=" group-hover:text-white text-xl sm:text-2xl font-bold">
                        {step.id}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold leading-tight text-black transition-colors duration-300">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-5 sm:mt-8 text-sm sm:text-base text-[#555] leading-7 sm:leading-8 font-semibold transition-colors duration-300">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section>
          <div className="flex justify-center">
            <h2 className="text-2xl sm:text-3xl md:text-2xl font-extrabold text-gray-900">
              What Our Clients Say
            </h2>
          </div>
        </section>
        <section className="w-full max-w-6xl mx-auto px-4 py-12">
          <div className="relative bg-white border border-red-200 p-8 md:p-10  shadow-sm hover:border-red-600 transition-all duration-300">
            <div className="absolute top-0 left-0 bottom-0  z-10" />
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
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16  border border-gray-200 p-1 flex items-center justify-center bg-gray-50 shrink-0">
                        <img
                          src={item.image}
                          alt={`${item.name} – client review`}
                          loading="lazy"
                          className="w-full h-full object-contain "
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg";
                          }}
                        />
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-1">
                          {item.name}
                        </h4>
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
                    <p className="text-gray-800 text-base md:text-lg leading-relaxed mb-8 max-w-4xl font-normal">
                      {item.review}
                    </p>
                    <div className="space-y-1 pb-2 md:pb-0">
                      <span className="text-xs text-gray-500 font-medium block">
                        verified
                      </span>
                      <img
                        src={item.verifiedImage}
                        alt="Verified Google review"
                        className="h-7 object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg";
                        }}
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="absolute bottom-8 right-8 md:bottom-10 md:right-10 flex items-center gap-2 z-20">
              <button
                className="custom-prev bg-red-700 hover:bg-red-600 text-white p-3  transition-colors duration-200 focus:outline-none cursor-pointer"
                aria-label="Previous Slide"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                className="custom-next bg-red-700 hover:bg-red-600 text-white p-3  transition-colors duration-200 focus:outline-none cursor-pointer"
                aria-label="Next Slide"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>
        {/* INDUSTRIES */}
        <section className="w-full px-3 sm:px-5 py-10 sm:py-12 max-w-7xl mx-auto">
          <div className="text-center max-w-x2 mx-auto space-y-2 mt-10 mb-10">
            <h2 className="text-3xl sm:text-3xl md:text-3xl font-extrabold text-gray-900">
              Why Trust DevApp Grid?
            </h2>
            <p className="text-xl text-gray-900">
              Need extra expertise or a dedicated team? Our developers, designers, and QA specialists work
              smoothly and 24/7 with you to deliver authentic iOS app development services, web, software
              development, and AI solutions.
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap justify-center gap-7 mt-10 mb-10">
            {stats.map((item, index) => (
              <div
                key={index}
                className="relative w-full sm:w-70 lg:w-45 rounded-2xl border border-[#E7E7E7] bg-white px-6 pt-10 pb-6"
              >
                <div className="absolute -top-8 right-0 w-15.5 h-15.5 rounded-2xl border border-[#E7E7E7] bg-white flex items-center justify-center">
                  <Image
                    src={item.icon}
                    alt={`${item.value} ${item.line1 ?? ""} ${item.line2 ?? ""}`.trim()}
                    width={44}
                    height={44}
                    className="w-11 h-11 object-contain"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-black leading-none">
                    {item.value}
                  </h3>

                  <p className="text-sm leading-tight text-black">
                    {item.line1}
                    <br />
                    {item.line2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="w-full bg-red-50 py-16 px-6 font-sans  sm:px-5 sm:py-12 max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <div className="mb-6 relative w-16 h-16 flex items-center justify-center">
              <Image
                src="/images/letdiscuss-icon.png.webp"
                alt="Get started with DevApp Grid"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight faq">
              Ready to Get Started?
            </h2>
            <p className="text-sm md:text-base text-black max-w-2xl mb-8 leading-relaxed faq">
              Send your Requirements on
            </p>
            <div className="w-full max-w-2xl bg-red-50 border border-red-300  py-4 px-6 mb-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm md:text-base font-bold text-gray-900">
                <a
                  href="mailto:info@devappgrid.com"
                  className="inline-flex items-center gap-1.5 hover:text-red-600  transition-colors"
                >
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
                  <span>info@devappgrid.com</span>
                </a>

                <span className="text-gray-900 font-normal">or</span>
                <div className="inline-flex items-center gap-1.5 flex-wrap justify-center">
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
                  <span>USA</span>
                  <a
                    href="tel:+18669788570"
                    className="hover:text-red-600 transition-colors"
                  >
                    +1 (866) 978-8570,
                  </a>
                  <a
                    href="tel:+13237477192"
                    className="hover:text-red-600 transition-colors"
                  >
                    +1 (323) 747-7192
                  </a>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <Link
                href="/lets-talk"
                className="group mt-6 sm:mt-8 bg-red-700 text-white px-6 py-3 font-semibold flex items-center justify-center gap-3 hover:bg-red-600 transition w-full sm:w-auto"
              >
                Let's Talk
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </Link>
            </div>
          </div>
        </section>
        <section className="py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-3 sm:px-5">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-center">
              Industries We Serve
            </h2>

            <p className="max-w-6xl mx-auto text-center  mt-4 sm:mt-6 leading-7 sm:leading-8 text-sm sm:text-base">
              Conventional solutions aren&apos;t what the people at DevApp Grid believe in. As all industries
              confront conundrum difficulties, we design technologies to meet industry standards. We provide
              sophisticated web apps and custom software development solutions customized to real-world needs.

            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-1 mt-8 sm:mt-12">
              {industries.map((item, index) => (
                <div
                  key={index}
                  className="relative h-40 sm:h-56 md:h-72 overflow-hidden group cursor-pointer"
                >
                  <Image
                    src={item.bgImage}
                    alt={item.title}
                    width={1200}
                    height={800}
                    sizes="100vw"
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/35 group-hover:bg-black/50 transition"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white shadow-lg flex items-center justify-center">
                      <img
                        src={item.icon}
                        alt={`${item.title} industry icon`}
                        loading="lazy"
                        className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 text-white font-bold text-sm sm:text-lg md:text-xl text-center w-full px-2">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-8 sm:py-12 w-full px-3 sm:px-5  max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="bg-red-50 p-6 sm:p-8 md:p-12 text-center lg:text-left">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
                Schedule an Interview & Get a Free Trial
              </h2>

              <p className="text-black text-sm sm:text-base md:text-lg leading-7 sm:leading-8 mt-4 sm:mt-6">
                Have the next brilliant idea? Let&apos;s make it happen. Engage
                with our reputable, passionate developers who are ready to execute
                your vision without taking any risks. Book a 7-day free trial and
                see the difference yourself.
              </p>

              <div className="flex justify-center lg:justify-start mt-8">
                <Link
                  href="/lets-talk"
                  className="group mt-6 sm:mt-8 bg-white text-black px-6 py-3 font-semibold flex items-center justify-center gap-3 hover:bg-red-100 transition w-full sm:w-auto"
                >
                  Hire Developers
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-2"
                  />
                </Link>
              </div>
            </div>

            <div className="bg-red-100 p-6 sm:p-8 md:p-12 text-center lg:text-left">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
                Your Project Needs Something Different? Let&apos;s Discuss It.
              </h2>

              <p className="text-black text-sm sm:text-base md:text-lg leading-7 sm:leading-8 mt-4 sm:mt-6">
                Outline the project you are working on. Our team can analyze the
                specifications, talk about potential strategies, and support you in
                determining the level of expertise required for your project.
              </p>

              <div className="flex justify-center lg:justify-start mt-8">
                <Link
                  href="/lets-talk"
                  className="group mt-6 sm:mt-8 bg-red-700 text-white px-6 py-3 font-semibold flex items-center justify-center gap-3 hover:bg-red-600 transition w-full sm:w-auto"
                >
                  Let's Discuss
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-2"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full px-3 sm:px-5 py-10 sm:py-12 max-w-7xl mx-auto">
          <div className="bg-red-50 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
              <div className="px-4 sm:px-8 md:px-14 py-8 sm:py-12 text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-black mb-4 sm:mb-8">
                  Building Technology Alongside Businesses With Big Ambitions.
                </h2>

                <p className="text-black text-sm sm:text-base md:text-lg leading-7 sm:leading-9 max-w-lg mx-auto lg:mx-0">
                  Every client comes to us with a different idea, challenge, and vision of success. We value the
                  opportunity to collaborate with businesses at every stage. From up-and-coming startups to prestigious
                  corporations, we build the technology that helps them move forward. Our strategy depends on our united
                  team collaboration, technical problem-solving, and the insight that the best partnerships are formed
                  with consistent effort and honest, open communication.
                </p>
              </div>

              <div className="flex justify-center lg:justify-end">
                <Image
                  src="/images/globe-vector.png.webp"
                  alt="DevApp Grid clients around the world"
                  width={520}
                  height={520}
                  className="w-full max-w-xs sm:max-w-md lg:max-w-130 object-contain"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-red-50 py-10 sm:py-12 px-4 sm:px-6 md:px-12 mt-5 pt-2 w-full  max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Image
              src="/images/letdiscuss-icon.png.webp"
              alt="Talk to the DevApp Grid team"
              width={64}
              height={64}
              className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 object-contain"
            />

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black faq">
              Have Questions? Let's Talk
            </h2>

            <p className="mt-4 sm:mt-5 text-black text-base sm:text-lg faq">
              Grab a seat with one of our technical experts, and collectively
              take your idea to the next level. There&apos;s no pressure, just a
              genuine discussion about your needs. Let us know what you need, and
              we&apos;ll handle it from there.
            </p>

            <div className="mt-6 sm:mt-8 border border-red-300 px-4 sm:px-6 py-4 sm:py-5 flex flex-col md:flex-row justify-center items-center gap-3 text-sm sm:text-base md:text-lg">
              <span className="font-semibold flex gap-1 items-center">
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
                <a href="mailto:info@devappgrid.com" className="hover:text-red-600">info@devappgrid.com</a>
              </span>

              <span className="hidden md:block">or</span>

              <span className="flex flex-wrap gap-1 items-center justify-center">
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
                USA: <a href="tel:+18669788570" className="font-bold hover:text-red-600">+1 (866) 978-8570</a>,{" "}<a href="tel:+13237477192" className="font-bold hover:text-red-600">+1 (323) 747-7192</a>
              </span>
            </div>

            <div className="flex justify-center">
              <Link
                href="/lets-talk"
                className="group mt-6 sm:mt-8 bg-red-700 text-white px-6 py-3 font-semibold flex items-center justify-center gap-3 hover:bg-red-600 transition w-full sm:w-auto"
              >
                Let's Discuss
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </Link>
            </div>
          </div>

        </section>

        <section className="mt-5 w-full px-3 sm:px-5 py-10 sm:py-12 max-w-7xl mx-auto">
           <h2 className="text-4xl font-bold text-center">
              Frequently Asked Questions
            </h2>

            <p className="mt-5 text-center text-[17px] text-black w-full mx-auto">
              Have questions about working with DevApp Grid? Here are some quick answers to help you understand our
              development process, services, and how we can support your project. Still have questions? Reach out
              to our team and we’ll be happy to discuss your requirements. To understand how to choose a
              software development company, evaluate technical expertise, relevant portfolio work,
              communication, security, development process, scalability, and support.
            </p>
          <div className="mt-12 space-y-4">
            {faqs_home_data.map((faq, index) => {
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
                      <div className="px-5 pb-5 text-[16px] leading-8 text-black ">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-12 w-full px-3 sm:px-5 py-10 sm:py-12 max-w-7xl mx-auto">
          <h2 className="flex items-center justify-center text-lg sm:text-xl md:text-2xl font-bold text-black leading-tight text-center">
            Let&apos;s Talk About What You&apos;re Looking to Build.
          </h2>
          <p className="flex items-center justify-center text-center mt-3 sm:mt-4 text-sm sm:text-base">
            Before consulting with a development team, you don&apos;t need to
            have every feature planned out. We are ready to hear about your
            early-stage concept, an existing application that needs improvement,
            or a full product specification.
          </p>
        </div>

        <ContactForm />
      </div>
      <section className="mb-5 overflow-hidden">
        <div className="marquee">
          <div className="marquee-content">
            {[...partners, ...partners].map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="w-35 h-17.5 sm:w-42.5 sm:h-20 md:w-55 md:h-23.75 bg-white border border-gray-200 rounded-md shadow-sm flex items-center justify-center p-3 shrink-0"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}