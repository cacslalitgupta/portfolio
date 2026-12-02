
// src/pages/Home.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import ServiceCard from "../components/ServiceCard";
import ContactForm from "../components/ContactForm";
import Calculators from "../components/Calculators";
import WhatsAppButton from "../components/WhatsAppButton";
import SocialSidebar from "../components/SocialSidebar";
import Footer from "../components/Footer";

// --------------------------------------------------
// REUSABLE SECTION HEADING
// --------------------------------------------------

function Head({ eyebrow, title, text, center }) {
  return (
    <div
      className={`mb-10 flex flex-col gap-4 sm:mb-12 ${
        center
          ? "items-center text-center"
          : "lg:flex-row lg:items-end lg:justify-between"
      }`}
    >
      <div className="max-w-2xl">
        <div className="eyebrow">{eyebrow}</div>

        <h2 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl lg:text-[44px]">
          {title}
        </h2>
      </div>

      {text && (
        <p className="max-w-md leading-relaxed text-muted">
          {text}
        </p>
      )}
    </div>
  );
}

// --------------------------------------------------
// PROCESS STEPS
// --------------------------------------------------

const process = [
  [
    "01",
    "Understand",
    "We learn about your business, goals and current setup.",
  ],
  [
    "02",
    "Plan",
    "We define the compliance and finance work required.",
  ],
  [
    "03",
    "Execute",
    "Our team handles filings, records and review.",
  ],
  [
    "04",
    "Advise",
    "You receive clear updates and practical next steps.",
  ],
];

// --------------------------------------------------
// HOMEPAGE
// --------------------------------------------------

export default function Home({ site }) {
  const s = site?.settings || {};
  const services = site?.services || [];
  const faqs = site?.faqs || [];

  const [openFaq, setOpenFaq] = useState(0);

  // ------------------------------------------------
  // DYNAMIC BUSINESS METRICS
  // ------------------------------------------------

  const metrics = [
    [s.experience, "Years of experience"],
    [s.clients, "Clients supported"],
    [s.businesses, "Businesses advised"],
    [s.response_time, "Typical response time"],
  ].filter(([value]) => value && String(value).trim());

  // ------------------------------------------------
  // BUSINESS IDENTITY
  // ------------------------------------------------

  const firmName = s.firm_name || "LG & Associates";
  const whatsappNumber = s.whatsapp || s.phone;

  return (
    <>
      {/* SEO METADATA */}
      <SEO />

      {/* SOCIAL SIDEBAR */}
      <SocialSidebar />

      {/* NAVIGATION */}
      <Navbar name={firmName} />

      <main>
        {/* ==========================================
            HERO SECTION
        ========================================== */}

        <section className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-28">
          {/* Background decoration */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -left-24 top-40 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
            {/* HERO CONTENT */}
            <div className="animate-rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-bold text-brand sm:text-sm">
                <Sparkles size={15} aria-hidden="true" />

                {s.tagline || "Professional CA & Financial Services"}
              </span>

              {/* PRIMARY HOMEPAGE HEADING */}
              <h1 className="mt-5 text-[2.35rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                CA Lalit Gupta

                <span className="mt-2 block text-brand">
                  Chartered Accountant in Siliguri
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {s.hero_text ||
                  "Professional GST, income tax, audit, accounting, TDS and business compliance services for individuals and businesses across Siliguri, North Bengal and India."}
              </p>

              {/* HERO ACTIONS */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact/"
                  className="btn btn-primary px-6 py-3.5"
                >
                  Book a consultation

                  <ArrowRight size={17} aria-hidden="true" />
                </Link>

                <Link
                  to="/services/"
                  className="btn btn-ghost px-6 py-3.5"
                >
                  Explore services
                </Link>
              </div>

              {/* TRUST POINTS */}
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-muted">
                {[
                  [CheckCircle2, "Practical advice"],
                  [ShieldCheck, "Confidential service"],
                  [Clock3, "Year-round support"],
                ].map(([Icon, label]) => (
                  <li
                    key={label}
                    className="flex items-center gap-2"
                  >
                    <Icon
                      size={17}
                      className="text-acctext"
                      aria-hidden="true"
                    />

                    {label}
                  </li>
                ))}
              </ul>
            </div>

            {/* HERO IMAGE / BUSINESS HIGHLIGHTS */}
            <div
              className="animate-rise relative min-h-[430px] overflow-hidden rounded-3xl bg-primary p-6 text-onprimary shadow-card sm:min-h-[520px] sm:p-8"
              style={{ animationDelay: ".12s" }}
            >
              <img
                src="/images/photo2_lalitgupta.avif"
                alt="CA Lalit Gupta, Chartered Accountant in Siliguri and associated with LG & Associates"
                className="absolute inset-0 h-full w-full object-cover"
                fetchPriority="high"
                width={1213}
                height={1296}
                decoding="async"
              />

              <div
                className="absolute inset-0 bg-primary/10"
                aria-hidden="true"
              />

              <div
                className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/35 to-primary/10"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="text-xs font-bold uppercase tracking-[0.18em] opacity-80">
                  {metrics.length
                    ? "Why clients work with us"
                    : "Our professional approach"}
                </div>

                <h2 className="mb-6 mt-3 max-w-2xl text-2xl font-bold leading-snug sm:text-3xl">
                  Numbers are only useful when they lead to better decisions.
                </h2>

                {metrics.length > 0 ? (
                  metrics.map(([value, label]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-4 border-t border-onprimary/20 py-3.5"
                    >
                      <b className="font-display text-2xl sm:text-3xl">
                        {value}
                      </b>

                      <span className="text-right text-sm opacity-85">
                        {label}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="border-t border-onprimary/20 py-3.5 text-sm leading-relaxed opacity-85">
                    We focus on accurate compliance, clear reporting and practical financial guidance for every client.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            SERVICES SECTION
        ========================================== */}

        <section className="section border-y border-line bg-surface/60">
          <div className="container-x">
            <Head
              eyebrow="Professional CA services"
              title={
                <>
                  One firm.{" "}
                  <span className="text-brand">
                    Many ways to help.
                  </span>
                </>
              }
              text="From routine compliance to strategic finance, get professional support for your taxation, accounting and business requirements."
            />

            {services.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {services.slice(0, 8).map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                  />
                ))}
              </div>
            ) : (
              <p className="text-muted">
                Services will appear here soon.
              </p>
            )}

            <div className="mt-8">
              <Link
                to="/services/"
                className="btn btn-ghost"
              >
                View all services

                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ==========================================
            ABOUT CA LALIT GUPTA
        ========================================== */}

        <section className="section">
          <div className="container-x grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
            {/* PROFILE IMAGE */}
            <div className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-accent p-7 text-onprimary sm:min-h-[420px] sm:p-9">
              <img
                src="/images/photo_lalitgupta.avif"
                width={2809}
                height={3001}
                loading="lazy"
                decoding="async"
                alt="CA Lalit Gupta, Chartered Accountant and founder of LG & Associates in Siliguri"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div
                className="absolute inset-0 bg-primary/10"
                aria-hidden="true"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/35 to-transparent"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="font-display text-6xl font-bold sm:text-7xl">
                  ₹
                </div>

                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Built around your business.
                </h3>

                <p className="mt-2 max-w-xl leading-relaxed opacity-85">
                  Clear reporting. Timely compliance. Decisions backed by numbers.
                </p>
              </div>
            </div>

            {/* ABOUT CONTENT */}
            <div>
              <div className="eyebrow">
                About CA Lalit Gupta
              </div>

              <h2 className="mb-5 mt-2 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                CA Lalit Gupta – Professional Chartered Accountant in Siliguri
              </h2>

              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {s.about_text ||
                  "CA Lalit Gupta is a Chartered Accountant and founder of LG & Associates, providing professional taxation, accounting, audit and business compliance services to individuals, traders and businesses in Siliguri and across North Bengal."}
              </p>

              <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
                {[
                  "Transparent communication",
                  "Practical tax planning",
                  "Structured bookkeeping",
                  "Business-focused advice",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-bold"
                  >
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-acctext"
                      aria-hidden="true"
                    />

                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  to="/about/"
                  className="btn btn-ghost"
                >
                  Know more about CA Lalit Gupta

                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            WORKING PROCESS
        ========================================== */}

        <section className="section relative overflow-hidden bg-primary text-onprimary">
          <img
            src="/images/ca_firm.avif"
            width={1643}
            height={957}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
            aria-hidden="true"
          />

          <div
            className="absolute inset-0 bg-primary/60"
            aria-hidden="true"
          />

          <div className="container-x relative z-10">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-[0.18em] opacity-80">
                A simple process
              </div>

              <h2 className="mb-4 mt-2 text-3xl font-bold sm:text-4xl lg:text-5xl">
                Less chasing. More clarity.
              </h2>

              <p className="leading-relaxed opacity-75">
                A straightforward engagement model designed to keep your financial work organised.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {process.map(([number, title, description]) => (
                <div
                  key={number}
                  className="rounded-2xl border border-onprimary/15 bg-onprimary/5 p-6"
                >
                  <div className="font-display font-bold text-accent">
                    {number}
                  </div>

                  <h3 className="mb-2 mt-7 text-xl font-bold">
                    {title}
                  </h3>

                  <p className="text-sm leading-relaxed opacity-70">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/process/"
                className="btn btn-accent"
              >
                See full process

                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ==========================================
            FINANCIAL CALCULATORS
        ========================================== */}

        <Calculators />

        {/* ==========================================
            FREQUENTLY ASKED QUESTIONS
        ========================================== */}

        {faqs.length > 0 && (
          <section className="section border-y border-line bg-surface/60">
            <div className="container-x grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
              {/* FAQ INTRODUCTION */}
              <div>
                <div className="eyebrow">
                  Questions
                </div>

                <h2 className="mb-4 mt-2 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  Frequently asked questions
                </h2>

                <p className="text-muted">
                  Can’t find what you’re looking for? Send us a message and we’ll help.
                </p>

                <Link
                  to="/faq/"
                  className="btn btn-ghost mt-6"
                >
                  All FAQs

                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              {/* FAQ ACCORDION */}
              <div className="grid gap-3">
                {faqs.slice(0, 4).map((faq, index) => {
                  const isOpen = openFaq === index;
                  const answerId = `home-faq-answer-${index}`;

                  return (
                    <div
                      key={faq.id || index}
                      className={`card overflow-hidden transition ${
                        isOpen ? "border-brand/40" : ""
                      }`}
                    >
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 p-5 text-left font-display font-semibold"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() =>
                          setOpenFaq(isOpen ? -1 : index)
                        }
                      >
                        <span>{faq.question}</span>

                        <ChevronDown
                          size={20}
                          className={`shrink-0 text-brand transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        id={answerId}
                        className={`grid transition-[grid-template-rows] duration-300 ${
                          isOpen
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 pb-5 leading-relaxed text-muted">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ==========================================
            CONTACT SECTION
        ========================================== */}

        <section className="section border-t border-line">
          <div className="container-x grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
            {/* CONTACT INTRODUCTION */}
            <div>
              <div className="eyebrow">
                Start a conversation
              </div>

              <h2 className="mb-4 mt-2 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Have a finance question? Let’s talk.
              </h2>

              <p className="leading-relaxed text-muted sm:text-lg">
                Tell us what you need help with. A member of LG & Associates will review your enquiry and get in touch.
              </p>
            </div>

            {/* CONTACT FORM */}
            <div className="card p-5 shadow-card sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* ============================================
          FOOTER
      ============================================ */}

      <Footer settings={s} />

      {/* WHATSAPP CONTACT */}
      <WhatsAppButton
        number={whatsappNumber}
        firm="CA Lalit Gupta | LG & Associates"
      />
    </>
  );
}
