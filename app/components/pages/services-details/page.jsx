"use client";

import { ChevronDown, ChevronRight, Paperclip, ArrowRight, Check, Timer, Clock, Hourglass } from "lucide-react";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import ContactForm from "../../contactForm/ContactForm";

import { useRouter } from "next/navigation";
import { submitContactForm } from "../../../../services/send-call-request";
import { serviceCategorieBySlug } from "../../../../services/all-sub-categories";

import { partners, industries, faqsData } from "../../../../utils/data";
import { serviceFaqs } from "./serviceFaqs";
import { getServicePage } from "./data"; // slug ke hisaab se page ka text, images aur icons


const sanitizePhone = (value) =>
  value.replace(/[^\d+\s()-]/g, "").replace(/(?!^)\+/g, "").slice(0, 20);

// 10–15 digits zaroori
const getPhoneError = (phone) => {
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

const demoteH1 = (html = "") =>
  String(html).replace(/<h1(\s|>)/gi, "<h2$1").replace(/<\/h1>/gi, "</h2>");

const cleanStyles = (html = "") =>
  String(html).replace(/\sstyle="[^"]*"/gi, "").replace(/\sstyle='[^']*'/gi, "");

const inputClass = (hasError) =>
  `w-full border-b-2 bg-transparent py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 transition-colors ${hasError ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-red-600"
  }`;

/* Chhota reusable section heading */
function SectionHeading({ title, text, className = "" }) {
  return (
    <div className={`mx-auto max-w-5xl text-center ${className}`}>
      <h2 className="text-2xl font-bold text-black sm:text-3xl md:text-4xl">{title}</h2>
      {text && (
        <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">{text}</p>
      )}
    </div>
  );
}

export default function ServicesDetails({ slug, initialService = null }) {
  const [serviceData, setServiceData] = useState(initialService);
  const [serviceLoading, setServiceLoading] = useState(!initialService && !!slug);
  const [serviceError, setServiceError] = useState("");
  const [open, setOpen] = useState(-1);
  const router = useRouter();

  const fileInputRef = useRef(null);
  const emptyForm = (svc) => ({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: svc?.name || svc?.title || "",
    service_category: svc?.category_name || svc?.category || "",
    file: null,
    sendNda: false,
  });
  const [formData, setFormData] = useState(() => emptyForm(initialService));
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });
  const [aboutImgOk, setAboutImgOk] = useState(true);
  const [whyImgOk, setWhyImgOk] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      if (initialService) return;
      if (!slug) {
        setServiceLoading(false);
        setServiceError("Service not found.");
        return;
      }
      try {
        setServiceLoading(true);
        setServiceError("");
        const res = await serviceCategorieBySlug(slug);
        const data = res?.data ?? res ?? null;
        setServiceData(data);
        setFormData((prev) => ({
          ...prev,
          service: data?.name || data?.title || "",
          service_category: data?.category_name || data?.category || "",
        }));
      } catch (error) {
        console.error("Service API Error:", error?.response?.data || error);
        setServiceError(
          error?.response?.data?.message || error?.message || "Failed to load service."
        );
      } finally {
        setServiceLoading(false);
      }
    };
    fetchService();
  }, [slug, initialService]);

  const handleChange = (e) => {
    const { name } = e.target;
    const value = name === "phone" ? sanitizePhone(e.target.value) : e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setFormData((prev) => ({ ...prev, file }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name?.trim()) newErrors.name = "Name is required";
    if (!formData.email?.trim()) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Enter a valid email address";
    const phoneError = getPhoneError(formData.phone);
    if (phoneError) newErrors.phone = phoneError;
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const payload = new FormData();
      payload.append("name", formData.name || "");
      payload.append("email", formData.email || "");
      payload.append("phone", (formData.phone || "").replace(/[\s()-]/g, ""));
      payload.append("message", formData.message || "");
      payload.append("is_nda", formData.sendNda ? "1" : "0");
      payload.append("service", formData.service || "");
      payload.append("service_category", formData.service_category || "");
      if (formData.file instanceof File) payload.append("file", formData.file);

      await submitContactForm(payload);

      setFormData(emptyForm(serviceData));
      setErrors({});
      if (fileInputRef.current) fileInputRef.current.value = "";
      router.push("/thanks-You");
    } catch (error) {
      console.error("API Error Response:", error?.response?.data);
      let errorMsg = "Failed to send message. Please try again later.";
      if (error?.response?.data?.errors?.file) {
        errorMsg = error.response.data.errors.file.join(" ");
      } else if (error?.response?.data?.message) {
        errorMsg = error.response.data.message;
      }
      setStatusMessage({ type: "error", text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  /* ---------- FAQs ---------- */
  const svcSlug = String(slug || serviceData?.slug || "").toLowerCase();
  const faqList = serviceFaqs[svcSlug]?.length
    ? serviceFaqs[svcSlug]
    : Array.isArray(serviceData?.faqs) && serviceData.faqs.length > 0
      ? serviceData.faqs.map((f) => ({ question: f.question, answer: f.answer }))
      : faqsData;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.map((f) => ({
      "@type": "Question",
      name: String(f.question || ""),
      acceptedAnswer: {
        "@type": "Answer",
        text: [String(f.answer || ""), ...(f.points || [])]
          .join(" ")
          .replace(/<[^>]*>/g, "")
          .trim(),
      },
    })),
  };

  /* Slug se data.ts ka page uthao (jaise "ios-app-development") */
  const PAGE = getServicePage(svcSlug);

  /* Backend se H2 aaye to wo use karo, warna data.ts wala */
  const heroH1 = serviceData?.h1 || PAGE?.hero.h1 || "";
  const heroH2 = serviceData?.h2 || PAGE?.hero.h2 || "";

  /* ---------- LOADING ---------- */
  if (serviceLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="animate-pulse space-y-6 lg:col-span-7">
            <div className="h-10 w-3/4 rounded-md bg-gray-200" />
            <div className="space-y-3">
              <div className="h-4 w-full rounded bg-gray-200" />
              <div className="h-4 w-11/12 rounded bg-gray-200" />
              <div className="h-4 w-4/5 rounded bg-gray-200" />
            </div>
            <div className="mt-6 h-64 w-full rounded-xl bg-gray-200" />
          </div>
          <div className="animate-pulse space-y-4 rounded-2xl border border-gray-100 bg-gray-50 p-6 lg:col-span-5">
            <div className="h-6 w-3/4 rounded bg-gray-200" />
            <div className="h-11 w-full rounded-lg bg-gray-200" />
            <div className="h-11 w-full rounded-lg bg-gray-200" />
            <div className="h-11 w-full rounded-lg bg-gray-200" />
            <div className="h-24 w-full rounded-lg bg-gray-200" />
            <div className="h-12 w-full rounded-lg bg-gray-300" />
          </div>
        </div>
      </div>
    );
  }

  if (serviceError && !serviceData) {
    return (
      <div className="flex min-h-125 items-center justify-center px-5">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600">Network Error</h2>
          <p className="mt-3 text-gray-600">{serviceError}</p>
        </div>
      </div>
    );
  }

  /* data.ts mein is slug ka page nahi mila */
  if (!PAGE) {
    return (
      <div className="flex min-h-125 items-center justify-center px-5">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-black">Page Not Found</h2>
          <p className="mt-3 text-gray-600">
            Is service ka content abhi available nahi hai.
          </p>
          <p className="mt-2 text-sm text-gray-400">{svcSlug}</p>
        </div>
      </div>
    );
  }

  /* ---------- PAGE ---------- */
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <style>{`
        .svc-h1 {
          font-size: clamp(30px, 4.2vw, 52px);
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -0.02em;
          background: linear-gradient(90deg, #e10600 0%, #b00012 45%, #5c0712 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: #b00012;
          padding-bottom: 0.06em;
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl">
        {/* ================= HERO + FORM ================= */}
        <section className="w-full px-4 py-8 sm:px-6 sm:py-12 md:py-16 lg:px-8">
          <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start">
            {/* LEFT */}
            <div className="w-full px-1 lg:min-w-0 lg:flex-1 lg:px-5">
              <h1 className="svc-h1 mb-4">{heroH1}</h1>
              <h2 className="svc-h2 mb-4">{heroH2}</h2>
              <p className="text-sm leading-7 text-black md:text-base">
                {PAGE.hero.text}
              </p>

              <ul className="mt-5 space-y-2">
                {PAGE.hero.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm font-semibold text-black">
                    <Check className="h-4 w-4 shrink-0 text-red-600" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-7">
                <Link
                  href={PAGE.hero.primaryBtn.href}
                  className="inline-flex items-center gap-2 bg-red-700 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-red-600"
                >
                  {PAGE.hero.primaryBtn.label} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={PAGE.hero.secondaryBtn.href}
                  className="inline-flex items-center gap-2 border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-800 shadow-sm transition hover:border-gray-400"
                >
                  {PAGE.hero.secondaryBtn.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* RIGHT - FORM */}
            <div className="relative w-full shrink-0 pt-2 lg:w-105 lg:max-w-105">
              <div className="relative w-full border border-blue-100/60 bg-[#F7F8FA] p-6 shadow-lg md:p-8">
                <div className="absolute -right-3 -top-6 z-10 w-24 drop-shadow-md md:w-28">
                  <img
                    src={PAGE.form.badge.src}
                    alt={PAGE.form.badge.alt}
                    className="h-auto w-full object-contain"
                  />
                </div>

                <h2 className="mb-1 text-xl font-extrabold text-black md:text-2xl">
                  {PAGE.form.title}
                </h2>
                <p className="mb-8 text-xs font-medium text-black md:text-sm">
                  {PAGE.form.subtitle}
                </p>

                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <label htmlFor="sc-name" className="sr-only">Name</label>
                    <input
                      id="sc-name"
                      autoComplete="name"
                      type="text"
                      name="name"
                      placeholder={PAGE.form.placeholders.name}
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass(errors.name)}
                    />
                    {errors.name && (
                      <span className="mt-1 block text-xs text-red-500">{errors.name}</span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="sc-email" className="sr-only">Email</label>
                    <input
                      id="sc-email"
                      autoComplete="email"
                      type="email"
                      name="email"
                      placeholder={PAGE.form.placeholders.email}
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass(errors.email)}
                    />
                    {errors.email && (
                      <span className="mt-1 block text-xs text-red-500">{errors.email}</span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="sc-phone" className="sr-only">Phone</label>
                    <input
                      id="sc-phone"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={20}
                      aria-invalid={!!errors.phone}
                      type="tel"
                      name="phone"
                      placeholder={PAGE.form.placeholders.phone}
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={() =>
                        formData.phone &&
                        setErrors((prev) => ({ ...prev, phone: getPhoneError(formData.phone) }))
                      }
                      className={inputClass(errors.phone)}
                    />
                    {errors.phone && (
                      <span className="mt-1 block text-xs text-red-500">{errors.phone}</span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="sc-message" className="sr-only">Project details</label>
                    <textarea
                      id="sc-message"
                      name="message"
                      rows={3}
                      placeholder={PAGE.form.placeholders.message}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full resize-y border-b-2 border-gray-300 bg-transparent py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-red-600"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1 text-xs text-black md:text-sm">
                    <label className="flex cursor-pointer items-center gap-1.5 font-medium">
                      <Paperclip className="h-4 w-4" />
                      <span>{PAGE.form.uploadLabel}</span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                    <span className="max-w-45 truncate text-gray-500">
                      {formData.file ? formData.file.name : PAGE.form.noFile}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="nda"
                      checked={formData.sendNda}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, sendNda: e.target.checked }))
                      }
                      className="h-4 w-4 cursor-pointer accent-gray-600"
                    />
                    <label
                      htmlFor="nda"
                      className="cursor-pointer select-none text-xs font-semibold text-black md:text-sm"
                    >
                      {PAGE.form.ndaLabel}
                    </label>
                  </div>

                  {statusMessage.text && (
                    <p
                      className={`text-sm ${statusMessage.type === "error" ? "text-red-600" : "text-green-600"
                        }`}
                    >
                      {statusMessage.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full cursor-pointer items-center justify-center bg-red-600 px-6 py-3 text-xs font-bold text-white shadow transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 md:text-sm"
                  >
                    {loading ? PAGE.form.sending : PAGE.form.submit}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
{(() => {
  const hasTrusted = Boolean(
    PAGE?.trusted?.title?.trim() || PAGE?.trusted?.text?.trim()
  );
  const validStats =
    PAGE?.stats?.filter(
      (item) =>
        item?.value?.toString().trim() ||
        item?.label?.trim() ||
        item?.image?.trim()
    ) || [];

  if (!hasTrusted && validStats.length === 0) return null;

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      {hasTrusted && (
        <SectionHeading
          title={PAGE.trusted.title}
          text={PAGE.trusted.text}
        />
      )}

      {validStats.length > 0 && (
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-x-5 gap-y-14 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
          {validStats.map(({ value, label, image }, i) => (
            <div
              key={`${value}-${label}-${i}`}
              className="group relative min-h-40 rounded-2xl border border-gray-200 bg-white px-6 pb-8 pt-12 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-7"
            >
              {image && (
                <div className="absolute -top-9 right-0 flex h-16 w-16 items-center justify-center rounded-2xl border border-gray-200 bg-white transition duration-300 group-hover:border-red-200">
                  <img
                    src={image}
                    alt={label || ""}
                    className="h-12 w-12 object-contain"
                  />
                </div>
              )}

              {value && (
                <span className="block text-xl font-bold text-black md:text-2xl">
                  {value}
                </span>
              )}

              {label && (
                <span className="mt-2 block whitespace-pre-line text-sm leading-6 text-gray-800">
                  {label}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
})()}

        {/* ================= TECH CARDS (sirf tab dikhe jab data ho) ================= */}
        {PAGE?.techCards?.cards?.length > 0 && (
          <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
            <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="lg:sticky lg:top-28">
                {PAGE.techCards.title && (
                  <h2 className="text-3xl font-bold leading-tight text-black md:text-4xl">
                    {PAGE.techCards.title}
                  </h2>
                )}
                {PAGE.techCards.paragraphs?.filter((p) => p?.trim()).map((p, i) => (
                  <p key={i} className="mt-4 text-sm leading-7 text-gray-700 md:text-base">
                    {p}
                  </p>
                ))}
              </div>

              <div className="space-y-5">
                {PAGE.techCards.cards.map(({ title, text, icon }, i) => (
                  <div
                    key={title}
                    className="group flex gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg sm:p-6"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-white transition duration-300 group-hover:border-red-200">
                      {icon ? (
                        <img src={icon} alt={title} className="h-10 w-10 object-contain" />
                      ) : (
                        <span className="text-base font-bold text-red-600">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-black md:text-lg">{title}</h3>
                      {text && <p className="mt-2 text-sm leading-6 text-gray-700">{text}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ================= TECH STACK (sirf tab dikhe jab data ho) ================= */}
        {PAGE?.techStack?.items?.some((t) => t?.trim()) && (
          <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
            {PAGE.techStack.title && (
              <SectionHeading title={PAGE.techStack.title} text={PAGE.techStack.text} />
            )}

            <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-3">
              {PAGE.techStack.items
                .filter((t) => t?.trim())
                .map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:text-red-700 hover:shadow-md"
                  >
                    {t}
                  </li>
                ))}
            </ul>
          </section>
        )}
        {PAGE?.about &&
          (PAGE.about.title ||
            PAGE.about.image ||
            PAGE.about.paragraphs?.some((p) => p?.trim())) && (() => {
            const hasImg = !!PAGE.about.image && aboutImgOk;
            return (
              <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
                <div
                  className={
                    hasImg
                      ? "grid items-center gap-10 lg:grid-cols-2"
                      : "mx-auto max-w-5xl text-center"
                  }
                >
                  <div>
                    {PAGE.about.title && (
                      <h2 className="text-3xl font-bold leading-tight text-black md:text-4xl">
                        {PAGE.about.title}
                      </h2>
                    )}

                    {PAGE.about.paragraphs?.filter((p) => p?.trim()).map((p, i) => (
                      <p key={i} className="mt-4 text-sm leading-7 text-gray-700 md:text-base">
                        {p}
                      </p>
                    ))}
                  </div>

                  {hasImg && (
                    <div className="overflow-hidden rounded-xl bg-gray-50">
                      <img
                        src={PAGE.about.image}
                        alt={PAGE.about.imageAlt || ""}
                        loading="lazy"
                        onError={() => setAboutImgOk(false)}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </section>
            );
          })()}

        {/* ================= WHY CHOOSE (image na ho to center) ================= */}
        {PAGE?.whyChoose &&
          (PAGE.whyChoose.title ||
            PAGE.whyChoose.text ||
            PAGE.whyChoose.image) && (() => {
            const hasImg = !!PAGE.whyChoose.image && whyImgOk;
            return (
              <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
                <div
                  className={
                    hasImg
                      ? "grid items-center gap-10 lg:grid-cols-2"
                      : "mx-auto max-w-5xl text-center"
                  }
                >
                  {hasImg && (
                    <div className="order-2 overflow-hidden rounded-xl bg-white shadow-xl lg:order-1">
                      <img
                        src={PAGE.whyChoose.image}
                        alt={PAGE.whyChoose.imageAlt || ""}
                        loading="lazy"
                        onError={() => setWhyImgOk(false)}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className={hasImg ? "order-1 lg:order-2" : ""}>
                    {PAGE.whyChoose.title && (
                      <h2 className="text-3xl font-bold leading-tight text-black md:text-4xl">
                        {PAGE.whyChoose.title}
                      </h2>
                    )}

                    {PAGE.whyChoose.text && (
                      <p className="mt-4 text-sm leading-7 text-gray-700 md:text-base">
                        {PAGE.whyChoose.text}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            );
          })()}

        {/* ================= HIRING MODELS (sirf tab dikhe jab data ho) ================= */}
        {PAGE?.hiring?.plans?.length > 0 && (
          <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
            {PAGE.hiring.title && (
              <SectionHeading title={PAGE.hiring.title} text={PAGE.hiring.text} />
            )}

            <div className="mx-auto mt-12 grid max-w-6xl items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PAGE.hiring.plans.map(({ title, icon, rows }, i) => {
                const FallbackIcon = [Timer, Clock, Hourglass][i % 3];
                return (
                  <div
                    key={title}
                    className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-slate-100 px-6 py-5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white transition duration-300 group-hover:border-red-200">
                        {icon ? (
                          <img src={icon} alt={title} className="h-9 w-9 object-contain" />
                        ) : (
                          <FallbackIcon className="h-6 w-6 text-red-600" />
                        )}
                      </span>
                      <h3 className="text-right text-lg font-bold text-black">{title}</h3>
                    </div>

                    <dl className="px-6 py-2">
                      {rows
                        ?.filter((r) => r?.label?.trim() || r?.value?.trim())
                        .map(({ label, value }) => (
                          <div
                            key={label}
                            className="flex items-start justify-between gap-4 border-b border-dashed border-gray-200 py-3 text-sm last:border-b-0"
                          >
                            <dt className="shrink-0 text-gray-500">{label}</dt>
                            <dd className="text-right font-medium text-gray-900">{value}</dd>
                          </div>
                        ))}
                    </dl>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ================= HIGHLIGHTS (sirf tab dikhe jab data ho) ================= */}
        {PAGE?.highlights?.items?.length > 0 && (
          <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
            {PAGE.highlights.title && (
              <SectionHeading title={PAGE.highlights.title} text={PAGE.highlights.text} />
            )}

            {PAGE.highlights.layout === "list" ? (
              <ul className="mx-auto mt-10 max-w-5xl divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white px-5 sm:px-8">
                {PAGE.highlights.items.map(({ title, text }) => (
                  <li key={title} className="group flex gap-3 py-4">
                    <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-red-600 transition duration-300 group-hover:translate-x-0.5" />
                    <p className="text-sm leading-7 text-gray-700 md:text-[15px]">
                      <span className="font-semibold text-black">{title}{text ? ":" : ""}</span>
                      {text && <> {text}</>}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
            <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PAGE.highlights.items.map(({ title, text }) => (
                <div
                  key={title}
                  className="group flex gap-4 rounded-lg border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-gray-900 text-black transition duration-300 group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold leading-snug text-black">{title}</h3>
                    {text && <p className="mt-2 text-[13px] leading-6 text-gray-700">{text}</p>}
                  </div>
                </div>
              ))}
            </div>
            )}
          </section>
        )}

        {PAGE?.process?.steps?.length > 0 && (
          <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
            <SectionHeading title={PAGE.process.title} text={PAGE.process.text} />

            <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-5">
              {PAGE.process.steps.map(({ title, text, icon: Icon, }, i) => (
                <div
                  key={title}
                  className="group flex min-h-60 flex-col rounded-lg border border-gray-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg sm:p-5"
                >
                  {/* Header: number + title + icon */}
                  <div className="mb-4 flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-gray-900 text-base font-bold text-black transition duration-300 group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                      {i + 1}
                    </span>

                    <h3 className="min-w-0 flex-1 text-[15px] font-bold leading-snug text-black">
                      {title}
                    </h3>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-300 bg-white transition duration-300 group-hover:border-red-200">
                      {Icon ? (
                        <img src={Icon} alt={title} className="h-7 w-7 object-contain" />
                      ) : (
                        Icon && <img src={Icon} alt={title} srcset="" />
                      )}
                    </div>
                  </div>

                  <p className="text-[13px] leading-6 text-gray-800">{text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= SERVICES ================= */}
        <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <SectionHeading title={PAGE.services.title} text={PAGE.services.text} />

          {PAGE.services.appTypes?.length > 0 && (
            <ul className="mx-auto mt-8 grid max-w-3xl gap-x-10 gap-y-2 sm:grid-cols-2">
              {PAGE.services.appTypes.map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm text-gray-800">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                  {t}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PAGE.services.cards.map(({ title, text, icon: Icon }) => (
              <div
                key={title}
                className="border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img src={Icon} alt={title} />
                <h3 className="mt-4 text-lg font-semibold text-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </section>
        {/* ================= WHY US (sirf tab dikhe jab data ho) ================= */}
        {PAGE?.whyUs?.cards?.length > 0 && (
          <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
            {PAGE.whyUs.title && (
              <SectionHeading title={PAGE.whyUs.title} text={PAGE.whyUs.text} />
            )}

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {PAGE.whyUs.cards.map(({ title, text, icon }, i) => (
                <div
                  key={title}
                  className="group border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-500 hover:shadow-lg"
                >
                  {icon ? (
                    <img src={icon} alt={title} className="h-20 w-20 object-contain" />
                  ) : (
                    <span className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-gray-900 text-base font-bold text-black transition duration-300 group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}
                  <h3 className="mt-4 text-lg font-semibold text-black">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">{text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= BENEFITS (sirf tab dikhe jab data ho) ================= */}
        {PAGE?.benefits?.points?.some((p) => p?.trim()) && (
          <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
            <div className="relative mx-auto overflow-hidden  border border-gray-200 bg-[#F7F8FA] px-5 py-12 sm:px-10 md:px-14 md:py-16">
              {/* soft red glow + dots */}
              <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-red-500/10 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:22px_22px]" />

              <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
                {/* LEFT: heading + count + CTA */}
                <div className="lg:col-span-4">

                  {PAGE.benefits.title && (
                    <h2 className="mt-5 text-2xl font-bold leading-tight text-black [text-wrap:balance] sm:text-3xl md:text-[34px]">
                      {PAGE.benefits.title}
                    </h2>
                  )}

                  {PAGE.benefits.text && (
                    <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
                      {PAGE.benefits.text}
                    </p>
                  )}

                  <div className="mt-8 flex items-end gap-3 border-t border-gray-200 pt-6">
                    <span className="text-5xl font-extrabold leading-none text-red-600">
                      {String(PAGE.benefits.points.filter((p) => p?.trim()).length).padStart(2, "0")}
                    </span>
                    <span className="pb-1 text-sm leading-5 text-gray-600">
                      reasons businesses
                      <br />
                      choose us
                    </span>
                  </div>

                  <Link
                    href="/contact-us"
                    className="mt-8 inline-flex items-center gap-2 bg-red-700 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-red-600"
                  >
                    Start Your Project <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {/* RIGHT: numbered benefit cards */}
                <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                  {PAGE.benefits.points
                    .filter((p) => p?.trim())
                    .map((p, i) => (
                      <li
                        key={p}
                        className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:shadow-lg"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-gray-900 text-sm font-bold text-black transition duration-300 group-hover:border-red-600 group-hover:bg-red-600 group-hover:text-white">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="pt-1.5 text-sm leading-6 text-gray-800">{p}</span>
                      </li>
                    ))}
                </ol>
              </div>
            </div>
          </section>
        )}
        <section className="py-10 sm:py-16">
          <div className="mx-auto max-w-7xl px-3 sm:px-5">
            <h2 className="faq text-center text-2xl font-bold sm:text-3xl md:text-5xl">
              {PAGE.industries.title}
            </h2>
            <p className="faq mx-auto mt-4 max-w-6xl px-4 text-center text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
              {PAGE.industries.text}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-1 sm:mt-12 md:grid-cols-3 lg:grid-cols-5">
              {industries?.map((item, index) => (
                <div
                  key={index}
                  className="group relative h-40 cursor-pointer overflow-hidden sm:h-56 md:h-72"
                >
                  <img
                    src={item?.bgImage}
                    alt={`${item?.title} app development`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/50" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg sm:h-16 sm:w-16 md:h-20 md:w-20">
                      <img
                        src={item?.icon}
                        alt={`${item?.title} icon`}
                        loading="lazy"
                        className="h-6 w-6 rounded-full object-cover sm:h-8 sm:w-8 md:h-10 md:w-10"
                      />
                    </div>
                  </div>
                  <h3 className="absolute bottom-3 left-1/2 w-full -translate-x-1/2 px-2 text-center text-sm font-bold text-white sm:bottom-6 sm:text-lg md:text-xl">
                    {item.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section>
          <div className="mx-auto max-w-7xl px-4 sm:px-5">
            <h2 className="faq text-center text-4xl font-bold">{PAGE.faq.title}</h2>
            <p className="faq mx-auto mt-5 w-full text-center text-[17px] text-gray-600">
              {PAGE.faq.text}
            </p>

            <div className="mt-12 space-y-4">
              {faqList.map((faq, index) => {
                const isOpen = open === index;
                const isHtml = /<[a-z][\s\S]*>/i.test(String(faq.answer || ""));
                return (
                  <div key={index} className="overflow-hidden rounded-lg border border-gray-200">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="text-lg font-semibold">{faq.question}</span>
                      <ChevronDown
                        size={22}
                        className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                    >
                      <div className="overflow-hidden">
                        {isHtml ? (
                          <div
                            className="px-5 pb-5 text-[16px] leading-8 text-black"
                            dangerouslySetInnerHTML={{
                              __html: demoteH1(cleanStyles(faq.answer)),
                            }}
                          />
                        ) : (
                          <div className="px-5 pb-5 text-[16px] leading-8 text-black">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-15 text-center">
              <h2 className="text-4xl font-bold">{PAGE.talk.title}</h2>
              <p className="faq mx-auto mt-6 w-full px-4 text-[17px] leading-8 text-gray-600">
                {PAGE.talk.text}
              </p>
            </div>
          </div>
        </section>

        <ContactForm />
      </div>

      {/* ================= PARTNERS MARQUEE ================= */}
      <section className="mb-5 overflow-hidden">
        <div className="marquee">
          <div className="marquee-content">
            {[...partners, ...partners].map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex h-17.5 w-35 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-white p-3 shadow-sm sm:h-20 sm:w-42.5 md:h-23.75 md:w-55"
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